/**
 *  Copyright (c) 2026 Red Hat, Inc. and others.
 *  All rights reserved. This program and the accompanying materials
 *  are made available under the terms of the Eclipse Public License v2.0
 *  which accompanies this distribution, and is available at
 *  https://www.eclipse.org/legal/epl-v20.html
 *
 *  Contributors:
 *  Red Hat Inc. - initial API and implementation
 */
import * as assert from 'assert';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ExtensionContext, Uri, window, workspace } from 'vscode';
import { Executable, LanguageClient, LanguageClientOptions, NotificationType, State } from 'vscode-languageclient/node';
import { setAutoRestartSuppressed } from '../client/clientErrorHandler';
import { getLanguageClientOptions, resetFailedStart, stopLanguageClientOnDeactivation, toRestartableClient, waitForPendingStop } from '../client/xmlClient';
import { ServerRestarter, stopClientOnDeactivation } from '../server/serverRestart';
import { RequirementsData } from '../server/requirements';
import { ExternalXmlSettings } from '../settings/externalXmlSettings';

/**
 * A minimal language server over stdio, run with the extension host's runtime.
 * argv: <pidfile> <mode>; appends its pid to <pidfile> (one line per launch); mode `fail-initialize` answers `initialize` with an
 * error and keeps running; mode `hang-initialize` never answers `initialize`
 * (a server stuck in its startup); mode `ask-config:<uri>` asks the client for
 * `xml.format.tabSize` of <uri> once initialized and sends the answer back
 * in a `test/configuration` notification.
 */
const FAKE_SERVER = `
const fs = require('fs');
const [pidfile, mode] = process.argv.slice(2);
fs.appendFileSync(pidfile, process.pid + '\\n');
let buffer = Buffer.alloc(0);
function send(message) {
  const body = Buffer.from(JSON.stringify(Object.assign({ jsonrpc: '2.0' }, message)), 'utf8');
  process.stdout.write('Content-Length: ' + body.length + '\\r\\n\\r\\n');
  process.stdout.write(body);
}
function handle(message) {
  if (message.method === 'initialize') {
    if (mode === 'hang-initialize') {
      return;
    }
    if (mode === 'fail-initialize') {
      send({ id: message.id, error: { code: -32603, message: 'initialize failed on purpose' } });
    } else {
      send({ id: message.id, result: { capabilities: {} } });
    }
  } else if (message.method === 'initialized' && mode.startsWith('ask-config:')) {
    send({ id: 'cfg', method: 'workspace/configuration', params: { items: [{ scopeUri: mode.substring('ask-config:'.length), section: 'xml.format.tabSize' }] } });
  } else if (message.id === 'cfg') {
    send({ method: 'test/configuration', params: { result: message.result } });
  } else if (message.method === 'shutdown') {
    send({ id: message.id, result: null });
  } else if (message.method === 'exit') {
    process.exit(0);
  }
}
process.stdin.on('data', chunk => {
  buffer = Buffer.concat([buffer, chunk]);
  for (;;) {
    const headerEnd = buffer.indexOf('\\r\\n\\r\\n');
    if (headerEnd < 0) { return; }
    const length = Number(/Content-Length: (\\d+)/i.exec(buffer.subarray(0, headerEnd).toString())[1]);
    if (buffer.length < headerEnd + 4 + length) { return; }
    const body = buffer.subarray(headerEnd + 4, headerEnd + 4 + length).toString('utf8');
    buffer = buffer.subarray(headerEnd + 4 + length);
    handle(JSON.parse(body));
  }
});
process.stdin.on('end', () => process.exit(0));
`;

function writeFakeServer(dir: string): string {
  const script = path.join(dir, 'fake-server.js');
  fs.writeFileSync(script, FAKE_SERVER);
  return script;
}

function fakeServerExecutable(script: string, pidfile: string, mode: string): Executable {
  return {
    command: process.execPath,
    args: [script, pidfile, mode],
    options: { env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' } }
  };
}

function readPids(pidfile: string): number[] {
  return fs.readFileSync(pidfile, 'utf8').split('\n').filter(line => line.trim()).map(Number);
}

function isAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

async function waitFor(condition: () => boolean, timeoutMs = 5000): Promise<boolean> {
  const end = Date.now() + timeoutMs;
  while (!condition()) {
    if (Date.now() > end) {
      return false;
    }
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  return true;
}

suite('resetFailedStart (vscode-languageclient StartFailed state)', function () {

  test('a failed start is cached by the client until it is reset', async function () {
    this.timeout(20000);
    const missing = path.join(os.tmpdir(), `no-such-xml-server-${Date.now()}`);
    // counts the launch attempts: the client reads `command` each time it spawns the server
    let launches = 0;
    const executable = {
      get command() {
        launches++;
        return missing;
      },
      args: [] as string[]
    } as Executable;
    const client = new LanguageClient('xml-reset-test', 'XML reset test', executable, { documentSelector: [] });
    try {
      await assert.rejects(client.start());
      assert.strictEqual(client.state, State.StartFailed);
      const afterFirst = launches;
      assert.ok(afterFirst > 0);

      // without a reset, start() returns the cached rejection and does not launch again
      await assert.rejects(client.start());
      assert.strictEqual(launches, afterFirst, 'start() after StartFailed should not launch the server');

      // after the reset, start() launches the server again
      resetFailedStart(client);
      await assert.rejects(client.start());
      assert.ok(launches > afterFirst, 'start() after resetFailedStart() should launch the server again');
    } finally {
      await client.dispose().catch(() => undefined);
    }
  });

  test('a server that failed to initialize cannot later tear down the restarted server', async function () {
    this.timeout(30000);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'xml-reset-test-'));
    const script = writeFakeServer(dir);
    const failedPidfile = path.join(dir, 'failed.pid');
    const executable = fakeServerExecutable(script, failedPidfile, 'fail-initialize');
    const client = new LanguageClient('xml-reset-test', 'XML reset test', executable, { documentSelector: [] });
    try {
      await assert.rejects(client.start());
      assert.strictEqual(client.state, State.StartFailed);
      const failedPid = readPids(failedPidfile)[0];

      // switch to a working server right away, as the restarter does by updating the executable in place
      const okPidfile = path.join(dir, 'ok.pid');
      executable.args = [script, okPidfile, 'ok'];
      resetFailedStart(client);
      await client.start();
      assert.strictEqual(client.state, State.Running);

      // vscode-languageclient terminates the failed server ~2s after the failed start;
      // its connection closing must not affect the running client
      assert.ok(await waitFor(() => !isAlive(failedPid)), 'the server that failed to initialize should be terminated');
      await new Promise(resolve => setTimeout(resolve, 1500));
      assert.strictEqual(client.state, State.Running);
      assert.strictEqual(readPids(okPidfile).length, 1, 'no other server should have been launched');
      assert.strictEqual(readPids(failedPidfile).length, 1, 'the failed server should not have been relaunched');
    } finally {
      await client.dispose().catch(() => undefined);
    }
  });
});

suite('stopping and deactivation with a real client', function () {

  test('a client that is stopping can be started again once waitForPendingStop() resolves', async function () {
    this.timeout(30000);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'xml-stop-test-'));
    const script = writeFakeServer(dir);
    const client = new LanguageClient('xml-stop-test', 'XML stop test', fakeServerExecutable(script, path.join(dir, 'ok.pid'), 'ok'), { documentSelector: [] });
    try {
      await client.start();
      const stopping = client.stop();
      // vscode-languageclient reports a stopping client as stopped, but refuses to start it
      assert.strictEqual(client.state, State.Stopped);
      await assert.rejects(client.start(), /stopping/);
      await waitForPendingStop(client);
      await stopping;
      await client.start();
      assert.strictEqual(client.state, State.Running);
    } finally {
      await client.dispose().catch(() => undefined);
    }
  });

  test('deactivation does not throw after a failed start, and the failed server ends terminated', async function () {
    this.timeout(30000);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'xml-deactivate-test-'));
    const script = writeFakeServer(dir);
    const pidfile = path.join(dir, 'failed.pid');
    const client = new LanguageClient('xml-deactivate-test', 'XML deactivate test', fakeServerExecutable(script, pidfile, 'fail-initialize'), { documentSelector: [] });
    try {
      await assert.rejects(client.start());
      assert.strictEqual(client.state, State.StartFailed);
      const failedPid = readPids(pidfile)[0];
      // client.stop() would throw here ("Client is not running and can't be stopped")
      await stopClientOnDeactivation(toRestartableClient(client));
      assert.notStrictEqual(client.state, State.Running);
      assert.ok(await waitFor(() => !isAlive(failedPid)), 'the server that failed to initialize should be terminated');
    } finally {
      await client.dispose().catch(() => undefined);
    }
  });
});

suite('a start that never completes (real client)', function () {

  /** The XML error handler, which auto-restarts a closed server unless that is suppressed. */
  function xmlErrorHandlerOptions(dir: string): LanguageClientOptions {
    const context = { globalStorageUri: Uri.file(dir), storageUri: Uri.file(dir), subscriptions: [] } as unknown as ExtensionContext;
    const xmlOptions = getLanguageClientOptions(path.join(dir, 'lemminx.log'), new ExternalXmlSettings(), {} as RequirementsData, context);
    return { documentSelector: [], errorHandler: xmlOptions.errorHandler };
  }

  /** Starts a server that never answers `initialize`, e.g. a crash auto-restart that hangs. */
  async function startHung(client: LanguageClient, pidfile: string): Promise<number> {
    client.start().catch(() => undefined);
    assert.ok(await waitFor(() => fs.existsSync(pidfile) && readPids(pidfile).length === 1), 'the hung server should be launched');
    await new Promise(resolve => setTimeout(resolve, 300));
    assert.strictEqual(client.state, State.Starting);
    return readPids(pidfile)[0];
  }

  test('a switch during a hung start terminates that server and starts the new one, with no other launch', async function () {
    this.timeout(30000);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'xml-hung-switch-test-'));
    const script = writeFakeServer(dir);
    const hungPidfile = path.join(dir, 'hung.pid');
    const okPidfile = path.join(dir, 'ok.pid');
    const executable = fakeServerExecutable(script, hungPidfile, 'hang-initialize');
    const client = new LanguageClient('xml-hung-test', 'XML hung start test', executable, xmlErrorHandlerOptions(dir));
    const errors: string[] = [];
    const restarter = new ServerRestarter(executable, async () => fakeServerExecutable(script, okPidfile, 'ok'),
      toRestartableClient(client), message => errors.push(message), setAutoRestartSuppressed, 500);
    try {
      const hungPid = await startHung(client, hungPidfile);
      const started = Date.now();
      assert.strictEqual(await restarter.restartIfExecutableChanged(), true, errors.join());
      assert.ok(Date.now() - started < 10000, `took ${Date.now() - started} ms`);
      assert.strictEqual(client.state, State.Running);
      assert.ok(await waitFor(() => !isAlive(hungPid)), 'the hung server should be terminated');
      // the closed hung server must not be auto-restarted, nor the running one disturbed
      await new Promise(resolve => setTimeout(resolve, 1500));
      assert.strictEqual(client.state, State.Running);
      assert.strictEqual(readPids(hungPidfile).length, 1, 'the hung server should not have been relaunched');
      assert.strictEqual(readPids(okPidfile).length, 1, 'the new server should have been launched once');
      assert.deepStrictEqual(errors, []);
    } finally {
      await restarter.dispose();
      setAutoRestartSuppressed(false);
      await client.dispose().catch(() => undefined);
    }
  });

  test('deactivation during a hung start terminates that server within the bound, without throwing or relaunching it', async function () {
    this.timeout(30000);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'xml-hung-deactivate-test-'));
    const script = writeFakeServer(dir);
    const pidfile = path.join(dir, 'hung.pid');
    const client = new LanguageClient('xml-hung-test', 'XML hung start test', fakeServerExecutable(script, pidfile, 'hang-initialize'), xmlErrorHandlerOptions(dir));
    try {
      const hungPid = await startHung(client, pidfile);
      const started = Date.now();
      await stopLanguageClientOnDeactivation(client, 500);
      assert.ok(Date.now() - started < 10000, `took ${Date.now() - started} ms`);
      assert.notStrictEqual(client.state, State.Starting);
      assert.ok(await waitFor(() => !isAlive(hungPid)), 'the hung server should be terminated');
      await new Promise(resolve => setTimeout(resolve, 1500));
      assert.strictEqual(readPids(pidfile).length, 1, 'the hung server should not have been auto-restarted');
      assert.notStrictEqual(client.state, State.Running);
    } finally {
      setAutoRestartSuppressed(false);
      await client.dispose().catch(() => undefined);
    }
  });
});

suite('workspace/configuration handler', function () {

  test('resolves the active editor indentation, also after the server restarted', async function () {
    this.timeout(30000);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'xml-config-test-'));
    const script = writeFakeServer(dir);
    const xmlFile = path.join(dir, 'test.xml');
    fs.writeFileSync(xmlFile, '<root/>');
    const document = await workspace.openTextDocument(Uri.file(xmlFile));
    const editor = await window.showTextDocument(document);
    // an indentation that no setting resolves to
    editor.options = { tabSize: 7, insertSpaces: true };

    const context = { globalStorageUri: Uri.file(dir), storageUri: Uri.file(dir), subscriptions: [] } as unknown as ExtensionContext;
    const xmlOptions = getLanguageClientOptions(path.join(dir, 'lemminx.log'), new ExternalXmlSettings(), {} as RequirementsData, context);
    const options: LanguageClientOptions = {
      documentSelector: [],
      middleware: { workspace: { configuration: xmlOptions.middleware?.workspace?.configuration } }
    };
    const executable = fakeServerExecutable(script, path.join(dir, 'server.pid'), `ask-config:${document.uri.toString()}`);
    const client = new LanguageClient('xml-config-test', 'XML configuration test', executable, options);
    const answers: unknown[][] = [];
    client.onNotification(new NotificationType<{ result: unknown[] }>('test/configuration'), params => { answers.push(params.result); });
    try {
      await client.start();
      assert.ok(await waitFor(() => answers.length === 1), 'the server should get an answer');
      assert.deepStrictEqual(answers[0], [7]);

      await client.stop();
      await client.start();
      assert.ok(await waitFor(() => answers.length === 2), 'the restarted server should get an answer');
      assert.deepStrictEqual(answers[1], [7], 'the handler should survive a restart of the server');
    } finally {
      await client.dispose().catch(() => undefined);
    }
  });
});
