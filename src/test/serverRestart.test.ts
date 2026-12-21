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
import { DEFAULT_START_WAIT_TIMEOUT_MS, ServerRestarter, RestartableClient, ServerExecutable, stopClientOnDeactivation } from '../server/serverRestart';

const JAVA: ServerExecutable = { command: '/jdk/bin/java', args: ['-cp', 'lemminx.jar'] };
const BINARY: ServerExecutable = { command: '/server/lemminx-linux', args: [] };

/**
 * Models the parts of `vscode-languageclient` (10.x) state handling that matter here:
 * - `start()` caches its promise: while starting or running, and also after a
 *   failed start (StartFailed), every later `start()` returns that cached
 *   promise without launching the server again;
 * - a server that exits during startup (crash auto-restart suppressed) leaves
 *   the client in StartFailed with no cached promise, yet `start()` resolves;
 * - `needsStop()` is true while starting or running, but `stop()` throws
 *   unless the client is running; a failing `stop()` still ends stopped;
 * - while stopping, `needsStop()` is false, `start()` throws and `stop()`
 *   returns the pending stop;
 * - `resetFailedStart()`, `waitForStop()` and `abortStart()` stand for the real adapter.
 */
class FakeClient implements RestartableClient {
  events: string[] = [];
  /** the next n starts reject (the client keeps the rejection cached) */
  failStartTimes = 0;
  /** the next n starts resolve, but the server exited during startup */
  dieOnStartTimes = 0;
  /** the next n stops reject (the client still ends stopped) */
  failStopTimes = 0;
  /** the next start stays in flight until {@link completeStart} is called */
  holdNextStart = false;
  /** when the in-flight start completes, a new one (e.g. a crash auto-restart) begins */
  startAgainAfterInFlight = false;
  state: 'running' | 'stopped' | 'startFailed' | 'starting' | 'stopping' = 'running';
  /** how many times a failed start was reset */
  resets = 0;
  /** whether `abortStart()` fails to terminate the start in progress (e.g. unsupported client internals) */
  abortFails = false;
  private onStart: Promise<void> | undefined = Promise.resolve();
  private settleStart: ((ok: boolean) => void) | undefined;
  private onStop: Promise<void> | undefined;
  private settleStop: (() => void) | undefined;
  constructor(private readonly executable: ServerExecutable) { }
  get running(): boolean {
    return this.state === 'running';
  }
  /** Puts the client in the stopped state (no cached start). */
  setStopped(): void {
    this.state = 'stopped';
    this.onStart = undefined;
  }
  /** Puts the client in the starting state, e.g. a crash auto-restart in flight. */
  beginInFlightStart(): void {
    this.state = 'starting';
    this.onStart = new Promise<void>((resolve, reject) => {
      this.settleStart = ok => {
        this.settleStart = undefined;
        if (ok) {
          this.state = 'running';
          resolve();
        } else {
          this.state = 'startFailed';
          reject(new Error('in-flight start failed'));
        }
        if (this.startAgainAfterInFlight) {
          this.startAgainAfterInFlight = false;
          this.beginInFlightStart();
        }
      };
    });
    this.onStart.catch(() => undefined);
  }
  /** Completes the in-flight start. */
  completeStart(ok = true): void {
    this.settleStart?.(ok);
  }
  /** Puts the client in the stopping state, e.g. the Restart Language Server command in progress. */
  beginStopping(): void {
    this.state = 'stopping';
    this.onStop = new Promise<void>(resolve => {
      this.settleStop = () => {
        this.settleStop = undefined;
        this.onStop = undefined;
        this.setStopped();
        resolve();
      };
    });
  }
  /** Completes the stop in progress. */
  completeStop(): void {
    this.settleStop?.();
  }
  isRunning(): boolean {
    return this.state === 'running';
  }
  needsStop(): boolean {
    return this.state === 'running' || this.state === 'starting';
  }
  async stop(): Promise<void> {
    this.events.push('stop');
    if (this.state === 'stopping') {
      return this.onStop;
    }
    if (this.state === 'stopped') {
      return;
    }
    if (this.state !== 'running') {
      // vscode-languageclient throws this when the client is not running
      // (starting, or StartFailed after a failed start)
      throw new Error(`Client is not running and can't be stopped. It's current state is: ${this.state}`);
    }
    if (this.failStopTimes > 0) {
      this.failStopTimes--;
      // e.g. the shutdown request timed out: the client still ends stopped
      this.setStopped();
      throw new Error('Stopping the server timed out');
    }
    this.setStopped();
  }
  start(): Promise<void> {
    if (this.state === 'stopping') {
      return Promise.reject(new Error('Client is currently stopping. Can only restart a full stopped client'));
    }
    if (this.onStart !== undefined) {
      // starting or running, or the cached rejection of a failed start
      return this.onStart;
    }
    // record which executable the client would spawn at start time
    this.events.push(`start:${this.executable.command}`);
    if (this.holdNextStart) {
      this.holdNextStart = false;
      this.beginInFlightStart();
      return this.onStart;
    }
    if (this.failStartTimes > 0) {
      this.failStartTimes--;
      this.state = 'startFailed';
      this.onStart = Promise.reject(new Error('spawn failed'));
      this.onStart.catch(() => undefined);
      return this.onStart;
    }
    if (this.dieOnStartTimes > 0) {
      this.dieOnStartTimes--;
      // the connection closed during initialize and the client did not restart it
      this.state = 'startFailed';
      this.onStart = undefined;
      return Promise.resolve();
    }
    this.state = 'running';
    this.onStart = Promise.resolve();
    return this.onStart;
  }
  /**
   * Like the real adapter: terminates the server being started, so that the
   * start fails, and resets the failed start; or fails and leaves it starting.
   */
  async abortStart(): Promise<boolean> {
    if (this.state !== 'starting') {
      return true;
    }
    this.events.push('abort');
    if (this.abortFails) {
      return false;
    }
    this.completeStart(false);
    this.resetFailedStart();
    return true;
  }
  resetFailedStart(): void {
    if (this.state === 'startFailed') {
      this.resets++;
      this.onStart = undefined;
    }
  }
  async waitForStop(): Promise<void> {
    await this.onStop;
  }
}

/** Lets pending promise callbacks run. */
async function flush(): Promise<void> {
  for (let i = 0; i < 10; i++) {
    await new Promise(resolve => setTimeout(resolve, 0));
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
    const { live, client, errors, restarter } = setup(async () => BINARY);
    client.failStartTimes = 1;
    // vscode-languageclient in StartFailed state: needsStop() is false, stop()
    // throws and start() returns the cached rejection unless the failed client
    // is reset first, so the rollback must reset it before start().
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.strictEqual(live.command, JAVA.command);
    assert.deepStrictEqual(client.events, ['stop', 'start:/server/lemminx-linux', 'start:/jdk/bin/java']);
    assert.strictEqual(client.running, true);
    assert.strictEqual(errors.length, 1);
  });

  test('a later toggle recovers after both the new server and the rollback failed to start', async function () {
    const { live, client, errors, restarter } = setup(async () => BINARY);
    client.failStartTimes = 2;
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.strictEqual(errors.length, 2);
    assert.strictEqual(client.state, 'startFailed');
    assert.strictEqual(await restarter.restartIfExecutableChanged(), true);
    assert.strictEqual(live.command, BINARY.command);
    assert.deepStrictEqual(client.events,
      ['stop', 'start:/server/lemminx-linux', 'start:/jdk/bin/java', 'start:/server/lemminx-linux']);
    assert.strictEqual(client.running, true);
  });

  test('reverting the setting after both the new server and the rollback failed starts the server again', async function () {
    let next = BINARY;
    const { live, client, errors, restarter } = setup(async () => next);
    client.failStartTimes = 2;
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.strictEqual(live.command, JAVA.command);
    assert.strictEqual(client.state, 'startFailed');
    assert.strictEqual(errors.length, 2);
    // the user reverts the setting: the executable is the configured one, but no server is running
    next = { ...JAVA, args: [...JAVA.args] };
    assert.strictEqual(await restarter.restartIfExecutableChanged(), true);
    assert.strictEqual(live.command, JAVA.command);
    assert.deepStrictEqual(client.events,
      ['stop', 'start:/server/lemminx-linux', 'start:/jdk/bin/java', 'start:/jdk/bin/java']);
    assert.strictEqual(client.running, true);
    assert.strictEqual(errors.length, 2);
    // once running again, an unchanged executable does not restart it
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.strictEqual(client.events.length, 4);
  });

  test('an unchanged executable does not start a server that was not stopped by a failed switch', async function () {
    const { client, restarter } = setup(async () => ({ ...JAVA, args: [...JAVA.args] }));
    client.setStopped();
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.deepStrictEqual(client.events, []);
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

  test('still switches when the current server is not running (stop() is skipped)', async function () {
    const { live, client, restarter } = setup(async () => BINARY);
    client.setStopped();
    assert.strictEqual(await restarter.restartIfExecutableChanged(), true);
    assert.strictEqual(live.command, BINARY.command);
    assert.deepStrictEqual(client.events, ['start:/server/lemminx-linux']);
  });

  test('still switches when stop() fails: the client always ends stopped', async function () {
    const { live, client, errors, restarter } = setup(async () => BINARY);
    client.failStopTimes = 1;
    assert.strictEqual(await restarter.restartIfExecutableChanged(), true);
    assert.strictEqual(live.command, BINARY.command);
    assert.deepStrictEqual(client.events, ['stop', 'start:/server/lemminx-linux']);
    assert.strictEqual(client.running, true);
    assert.deepStrictEqual(errors, []);
  });

  test('rolls back when the new server exits during startup (start() resolves, but the client is not running)', async function () {
    const { live, client, errors, restarter } = setup(async () => BINARY);
    client.dieOnStartTimes = 1;
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.strictEqual(live.command, JAVA.command);
    assert.deepStrictEqual(client.events, ['stop', 'start:/server/lemminx-linux', 'start:/jdk/bin/java']);
    assert.strictEqual(client.running, true);
    assert.strictEqual(errors.length, 1);
    assert.ok(errors[0].includes('exited during startup'), errors[0]);
  });

  test('reports when the restored previous server also exits during startup', async function () {
    const { live, client, errors, restarter } = setup(async () => BINARY);
    client.dieOnStartTimes = 2;
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.strictEqual(live.command, JAVA.command);
    assert.strictEqual(client.running, false);
    assert.strictEqual(errors.length, 2);
  });

  test('a toggle while the client is starting waits for that start, then switches', async function () {
    const { live, client, errors, restarter } = setup(async () => BINARY);
    client.beginInFlightStart();
    const result = restarter.restartIfExecutableChanged();
    await flush();
    client.completeStart();
    assert.strictEqual(await result, true);
    assert.strictEqual(live.command, BINARY.command);
    assert.deepStrictEqual(client.events, ['stop', 'start:/server/lemminx-linux']);
    assert.strictEqual(client.running, true);
    assert.deepStrictEqual(errors, []);
  });

  test('a toggle while the client is starting switches after that start failed', async function () {
    const { live, client, errors, restarter } = setup(async () => BINARY);
    client.beginInFlightStart();
    const result = restarter.restartIfExecutableChanged();
    await flush();
    client.completeStart(false);
    assert.strictEqual(await result, true);
    assert.strictEqual(live.command, BINARY.command);
    assert.deepStrictEqual(client.events, ['start:/server/lemminx-linux']);
    assert.strictEqual(client.running, true);
    assert.deepStrictEqual(errors, []);
  });

  test('does not switch when the client is still starting after waiting for it', async function () {
    const { live, client, errors, restarter } = setup(async () => BINARY);
    client.beginInFlightStart();
    client.startAgainAfterInFlight = true;
    const result = restarter.restartIfExecutableChanged();
    await flush();
    client.completeStart();
    assert.strictEqual(await result, false);
    assert.strictEqual(live.command, JAVA.command);
    assert.ok(!client.events.some(e => e.startsWith('start:')), client.events.join());
    assert.strictEqual(errors.length, 1);
    client.completeStart();
  });

  test('dispose() during an in-flight start stops the new server and reports no switch', async function () {
    const { client, restarter } = setup(async () => BINARY);
    client.holdNextStart = true;
    const result = restarter.restartIfExecutableChanged();
    await flush();
    assert.deepStrictEqual(client.events, ['stop', 'start:/server/lemminx-linux']);
    let disposed = false;
    void Promise.resolve(restarter.dispose()).then(() => { disposed = true; });
    await flush();
    assert.strictEqual(disposed, false, 'dispose() should wait for the in-flight restart');
    client.completeStart();
    assert.strictEqual(await result, false);
    await flush();
    assert.strictEqual(disposed, true);
    assert.deepStrictEqual(client.events, ['stop', 'start:/server/lemminx-linux', 'stop']);
    assert.strictEqual(client.state, 'stopped');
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

  test('a toggle while the client is stopping (e.g. Restart Language Server) waits for that stop, then switches', async function () {
    const { live, client, errors, restarter } = setup(async () => BINARY);
    client.beginStopping();
    const result = restarter.restartIfExecutableChanged();
    await flush();
    assert.ok(!client.events.some(e => e.startsWith('start:')), 'must not start while stopping: ' + client.events.join());
    client.completeStop();
    assert.strictEqual(await result, true);
    assert.strictEqual(live.command, BINARY.command);
    assert.deepStrictEqual(client.events, ['start:/server/lemminx-linux']);
    assert.strictEqual(client.running, true);
    assert.deepStrictEqual(errors, []);
  });

  test('once the client is observed running again after a failed switch, an unchanged executable does not restart it', async function () {
    let next = BINARY;
    const { client, errors, restarter } = setup(async () => next);
    client.failStartTimes = 2;
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.strictEqual(errors.length, 2);
    // the server is started again outside the restarter, which observes it running
    client.resetFailedStart();
    await client.start();
    restarter.notifyClientRunning();
    // later it crashes and is not restarted; reverting the setting must not start it unexpectedly
    client.setStopped();
    next = { ...JAVA, args: [...JAVA.args] };
    const starts = client.events.length;
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.strictEqual(client.events.length, starts, client.events.join());
  });
});

suite('ServerRestarter with a start that never completes', function () {

  /** short bound for the tests; production uses DEFAULT_START_WAIT_TIMEOUT_MS */
  const WAIT_MS = 50;

  function setupHung(waitMs = WAIT_MS) {
    const live: ServerExecutable = { ...JAVA, args: [...JAVA.args] };
    const client = new FakeClient(live);
    const errors: string[] = [];
    const restarter = new ServerRestarter(live, async () => BINARY, client, msg => errors.push(msg), undefined, waitMs);
    // e.g. a crash auto-restart of the current server whose initialize is never answered
    client.beginInFlightStart();
    return { live, client, errors, restarter };
  }

  test('the default bound for waiting on a start is generous yet finite', function () {
    assert.ok(DEFAULT_START_WAIT_TIMEOUT_MS >= 30000 && DEFAULT_START_WAIT_TIMEOUT_MS <= 120000, String(DEFAULT_START_WAIT_TIMEOUT_MS));
  });

  test('a toggle during a hung start aborts it after the bound and switches to the new executable', async function () {
    const { live, client, errors, restarter } = setupHung();
    const started = Date.now();
    assert.strictEqual(await restarter.restartIfExecutableChanged(), true);
    assert.ok(Date.now() - started < 1000, `took ${Date.now() - started} ms`);
    assert.strictEqual(live.command, BINARY.command);
    assert.deepStrictEqual(client.events, ['abort', 'start:/server/lemminx-linux']);
    assert.strictEqual(client.running, true);
    assert.deepStrictEqual(errors, []);
  });

  test('if the hung start cannot be aborted, the executable is kept, an error is reported and the queue settles', async function () {
    const { live, client, errors, restarter } = setupHung();
    client.abortFails = true;
    assert.strictEqual(await restarter.restartIfExecutableChanged(), false);
    assert.strictEqual(live.command, JAVA.command);
    assert.deepStrictEqual(client.events, ['abort']);
    assert.strictEqual(errors.length, 1);
    assert.ok(errors[0].includes('Please reload VS Code'), errors[0]);
    // the next toggle runs: here the old start has completed meanwhile
    client.completeStart();
    assert.strictEqual(await restarter.restartIfExecutableChanged(), true);
    assert.strictEqual(live.command, BINARY.command);
    assert.deepStrictEqual(client.events, ['abort', 'stop', 'start:/server/lemminx-linux']);
  });

  test('dispose() during a toggle waiting on a hung start settles within the bound', async function () {
    const { live, client, restarter } = setupHung();
    client.abortFails = true;
    const result = restarter.restartIfExecutableChanged();
    await flush();
    await restarter.dispose();
    assert.strictEqual(await result, false);
    assert.strictEqual(live.command, JAVA.command);
  });

  test('a start that completes within the bound is not aborted', async function () {
    const { live, client, restarter } = setupHung(10000);
    const result = restarter.restartIfExecutableChanged();
    await flush();
    client.completeStart();
    assert.strictEqual(await result, true);
    assert.strictEqual(live.command, BINARY.command);
    assert.deepStrictEqual(client.events, ['stop', 'start:/server/lemminx-linux']);
  });
});

suite('stopClientOnDeactivation', function () {

  test('a running client is stopped', async function () {
    const client = new FakeClient({ ...JAVA });
    await stopClientOnDeactivation(client);
    assert.deepStrictEqual(client.events, ['stop']);
    assert.strictEqual(client.state, 'stopped');
  });

  test('a client whose start failed (StartFailed) does not throw and its failed start is reset', async function () {
    const client = new FakeClient({ ...JAVA });
    client.setStopped();
    client.failStartTimes = 1;
    await assert.rejects(client.start());
    assert.strictEqual(client.state, 'startFailed');
    await stopClientOnDeactivation(client);
    assert.strictEqual(client.resets, 1);
  });

  test('a client that is starting (e.g. crash auto-restart) is stopped once the start completes', async function () {
    const client = new FakeClient({ ...JAVA });
    client.beginInFlightStart();
    const done = stopClientOnDeactivation(client);
    await flush();
    client.completeStart();
    await done;
    assert.strictEqual(client.state, 'stopped');
  });

  test('a client whose in-flight start fails does not throw and is reset', async function () {
    const client = new FakeClient({ ...JAVA });
    client.beginInFlightStart();
    const done = stopClientOnDeactivation(client);
    await flush();
    client.completeStart(false);
    await done;
    assert.strictEqual(client.resets, 1);
  });

  test('a client that is stopping is awaited without throwing', async function () {
    const client = new FakeClient({ ...JAVA });
    client.beginStopping();
    let finished = false;
    const done = stopClientOnDeactivation(client).then(() => { finished = true; });
    await flush();
    assert.strictEqual(finished, false);
    client.completeStop();
    await done;
    assert.strictEqual(client.state, 'stopped');
  });

  test('deactivation after dispose() during a switch whose new server fails to start', async function () {
    const live: ServerExecutable = { ...JAVA, args: [...JAVA.args] };
    const client = new FakeClient(live);
    const restarter = new ServerRestarter(live, async () => BINARY, client, () => { });
    client.holdNextStart = true;
    const result = restarter.restartIfExecutableChanged();
    await flush();
    const disposed = restarter.dispose();
    client.completeStart(false);
    assert.strictEqual(await result, false);
    await disposed;
    assert.strictEqual(client.state, 'startFailed');
    await stopClientOnDeactivation(client);
    assert.strictEqual(client.resets, 1);
    assert.strictEqual(live.command, JAVA.command);
  });

  test('a client whose start never completes is aborted after the bound, without throwing', async function () {
    const client = new FakeClient({ ...JAVA });
    client.beginInFlightStart();
    await stopClientOnDeactivation(client, 50);
    assert.deepStrictEqual(client.events, ['abort']);
    assert.notStrictEqual(client.state, 'starting');
  });

  test('a client whose hung start cannot be aborted is left after the bound, without throwing', async function () {
    const client = new FakeClient({ ...JAVA });
    client.beginInFlightStart();
    client.abortFails = true;
    await stopClientOnDeactivation(client, 50);
    assert.deepStrictEqual(client.events, ['abort']);
  });
});
