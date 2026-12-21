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
import { ServerRestarter, RestartableClient, ServerExecutable } from '../server/serverRestart';

const JAVA: ServerExecutable = { command: '/jdk/bin/java', args: ['-cp', 'lemminx.jar'] };
const BINARY: ServerExecutable = { command: '/server/lemminx-linux', args: [] };

class FakeClient implements RestartableClient {
  events: string[] = [];
  failStartTimes = 0;
  failStopTimes = 0;
  running = true;
  constructor(private readonly executable: ServerExecutable) { }
  isRunning(): boolean {
    return this.running;
  }
  needsStop(): boolean {
    return this.running;
  }
  async stop(): Promise<void> {
    this.events.push('stop');
    if (this.failStopTimes > 0) {
      this.failStopTimes--;
      // vscode-languageclient throws this when the client is not running
      // (e.g. StartFailed after a failed start, or already stopped)
      throw new Error("Client is not running and can't be stopped.");
    }
    this.running = false;
  }
  async start(): Promise<void> {
    // record which executable the client would spawn at start time
    this.events.push(`start:${this.executable.command}`);
    if (this.failStartTimes > 0) {
      this.failStartTimes--;
      this.running = false;
      throw new Error('spawn failed');
    }
    this.running = true;
  }
}

suite('ServerRestarter (xml.server.preferBinary change)', function () {

  function setup(next: () => Promise<ServerExecutable>) {
    const live: ServerExecutable = { ...JAVA, args: [...JAVA.args] };
    const client = new FakeClient(live);
    const errors: string[] = [];
    const restarter = new ServerRestarter(live, next, client, msg => errors.push(msg));
    return { live, client, errors, restarter };
  }

  test('switches java -> binary: updates live executable in place and restarts only the server', async function () {
    const { live, client, restarter } = setup(async () => BINARY);
    assert.strictEqual(await restarter.restartIfExecutableChanged(), true);
    assert.strictEqual(live.command, BINARY.command);
    assert.deepStrictEqual(live.args, []);
    assert.deepStrictEqual(client.events, ['stop', 'start:/server/lemminx-linux']);
  });

  test('switches binary -> java the same way', async function () {
    const live: ServerExecutable = { ...BINARY };
    const client = new FakeClient(live);
    const restarter = new ServerRestarter(live, async () => JAVA, client, () => { });
    assert.strictEqual(await restarter.restartIfExecutableChanged(), true);
    assert.strictEqual(live.command, JAVA.command);
    assert.deepStrictEqual(live.args, JAVA.args);
    assert.deepStrictEqual(client.events, ['stop', 'start:/jdk/bin/java']);
  });

  test('does not restart when the resolved executable is unchanged (e.g. java extensions force java)', async function () {
    const { client, restarter } = setup(async () => ({ ...JAVA, args: [...JAVA.args] }));
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.deepStrictEqual(client.events, []);
  });

  test('keeps the running server and reports an error when the new executable cannot be prepared', async function () {
    const { live, client, errors, restarter } = setup(async () => { throw new Error('no binary'); });
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.deepStrictEqual(client.events, []);
    assert.strictEqual(live.command, JAVA.command);
    assert.strictEqual(errors.length, 1);
    assert.ok(errors[0].includes('no binary'));
  });

  test('rolls back to the previous executable when the new server fails to start', async function () {
    const { live, client, errors, restarter } = setup(async () => BINARY);
    client.failStartTimes = 1;
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.strictEqual(live.command, JAVA.command);
    assert.deepStrictEqual(client.events, ['stop', 'start:/server/lemminx-linux', 'start:/jdk/bin/java']);
    assert.strictEqual(errors.length, 1);
  });

  test('rollback still starts the previous server after a failed start (StartFailed state)', async function () {
    const { live, client, restarter } = setup(async () => BINARY);
    client.failStartTimes = 1;
    // vscode-languageclient in StartFailed state: needsStop() is false and
    // stop() throws "Client is not running and can't be stopped", so the
    // rollback must not depend on stop() succeeding before start().
    const originalStop = client.stop.bind(client);
    let stopCalls = 0;
    client.stop = async () => {
      stopCalls++;
      if (stopCalls > 1) {
        throw new Error("Client is not running and can't be stopped. It's current state is: startFailed");
      }
      return originalStop();
    };
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.strictEqual(live.command, JAVA.command);
    assert.deepStrictEqual(client.events, ['stop', 'start:/server/lemminx-linux', 'start:/jdk/bin/java']);
    assert.strictEqual(client.running, true);
  });

  test('suppresses crash auto-restart during the controlled restart, including rollback', async function () {
    const live: ServerExecutable = { ...JAVA, args: [...JAVA.args] };
    const client = new FakeClient(live);
    client.failStartTimes = 1;
    const suppressedStates: boolean[] = [];
    let suppressed = false;
    const originalStart = client.start.bind(client);
    client.start = async () => { suppressedStates.push(suppressed); return originalStart(); };
    const restarter = new ServerRestarter(live, async () => BINARY, client, () => { },
      value => { suppressed = value; });
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    // both the new-server start and the rollback start ran suppressed, then it is released
    assert.deepStrictEqual(suppressedStates, [true, true]);
    assert.strictEqual(suppressed, false);
  });

  test('a slow prepare superseded by a newer toggle is skipped; the newer toggle applies', async function () {
    let releaseFirstPrepare!: () => void;
    let prepareCalls = 0;
    const { client, restarter } = setup(async () => {
      prepareCalls++;
      if (prepareCalls === 1) {
        await new Promise<void>(resolve => { releaseFirstPrepare = resolve; });
      }
      return BINARY;
    });
    const first = restarter.restartIfExecutableChanged();
    // let the first call reach its (slow) prepare, then toggle again
    await new Promise(resolve => setTimeout(resolve, 0));
    const second = restarter.restartIfExecutableChanged();
    releaseFirstPrepare();
    assert.deepStrictEqual(await Promise.all([first, second]), [false, true]);
    assert.deepStrictEqual(client.events, ['stop', 'start:/server/lemminx-linux']);
  });

  test('still switches when the current server is not running (stop() throws)', async function () {
    const { live, client, restarter } = setup(async () => BINARY);
    client.running = false;
    client.failStopTimes = 1;
    assert.strictEqual(await restarter.restartIfExecutableChanged(), true);
    assert.strictEqual(live.command, BINARY.command);
    assert.deepStrictEqual(client.events, ['start:/server/lemminx-linux']);
  });

  test('does not switch when the current server could not be stopped', async function () {
    const { live, client, errors, restarter } = setup(async () => BINARY);
    client.failStopTimes = 1;
    client.running = true;
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.strictEqual(live.command, JAVA.command);
    assert.deepStrictEqual(client.events, ['stop']);
    assert.strictEqual(errors.length, 1);
  });

  test('does nothing after dispose()', async function () {
    const { client, restarter } = setup(async () => BINARY);
    restarter.dispose();
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.deepStrictEqual(client.events, []);
  });

  test('concurrent triggers are serialized: one restart, no loop', async function () {
    let calls = 0;
    const { client, restarter } = setup(async () => { calls++; return BINARY; });
    const results = await Promise.all([
      restarter.restartIfExecutableChanged(),
      restarter.restartIfExecutableChanged(),
      restarter.restartIfExecutableChanged()
    ]);
    assert.deepStrictEqual(results, [false, false, true]);
    assert.strictEqual(calls, 1);
    assert.deepStrictEqual(client.events, ['stop', 'start:/server/lemminx-linux']);
  });
});
