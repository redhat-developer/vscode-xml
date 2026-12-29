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
import type { ExecutableOptions, Transport } from 'vscode-languageclient/node';

/**
 * The subset of `vscode-languageclient`'s `Executable` that this module relies on.
 * (Type-only imports, so this module has no runtime dependency on the `vscode` API
 * and can be unit-tested outside the extension host.)
 */
export interface ServerExecutable {
  command: string;
  args?: string[];
  options?: ExecutableOptions;
  transport?: Transport;
}

/** The subset of `LanguageClient` that is needed to restart the server. */
export interface RestartableClient {
  stop(): Promise<void>;
  start(): Promise<void>;
  isRunning?(): boolean;
  needsStop?(): boolean;
  /**
   * Makes a client whose last start failed (StartFailed) startable again.
   * `vscode-languageclient` keeps the rejected start promise in that state and
   * returns it from every later `start()` without launching the server.
   * No-op in any other state.
   */
  resetFailedStart?(): void;
  /**
   * Resolves once a stop that is in progress has completed (`start()` throws
   * while the client is stopping); resolves at once if the client is not stopping.
   */
  waitForStop?(): Promise<void>;
  /**
   * Aborts a start that is in progress, e.g. one whose server never answers
   * `initialize`, by terminating the server being started, and makes the client
   * startable again. Resolves at once with true if the client is not starting.
   *
   * @returns true if the client is no longer starting; false if the start
   *          could not be aborted (the client is then still starting)
   */
  abortStart?(): Promise<boolean>;
}

/**
 * How long to wait for a start of the server that is already in progress
 * (e.g. a crash auto-restart) before aborting it, when the server has to be
 * stopped (switching it, or deactivating).
 *
 * `vscode-languageclient` (10.x) puts no time limit on `initialize`, so a server
 * that never answers it would otherwise block switching, `dispose()` and deactivation
 * forever. The bound covers launching the server and its `initialize`: LemMinX on
 * Java usually takes a few seconds, but a cold JVM start with Java extensions on
 * the classpath on a slow or loaded machine can take much longer, so this is an
 * order of magnitude above that rather than a tight limit.
 */
export const DEFAULT_START_WAIT_TIMEOUT_MS = 60_000;

/**
 * Waits for the client's start that is in progress, at most `timeoutMs`, then aborts it.
 * `start()` returns the start in progress while the client is starting.
 *
 * @returns true if the start completed (successfully or not) or was aborted;
 *          false if it is still in progress because it could not be aborted
 */
async function waitForStartOrAbort(client: RestartableClient, timeoutMs: number): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const settled = client.start().then(() => true, () => true);
  const timedOut = new Promise<boolean>(resolve => { timer = setTimeout(() => resolve(false), timeoutMs); });
  try {
    if (await Promise.race([settled, timedOut])) {
      return true;
    }
  } finally {
    clearTimeout(timer);
  }
  return client.abortStart ? client.abortStart() : false;
}

/**
 * Stops the client on deactivation, whatever state it is in, without throwing:
 * `stop()` throws unless the client is running (or stopping/stopped).
 * - stopping: waits for that stop;
 * - starting (e.g. a crash auto-restart): waits for that start, at most
 *   `startWaitTimeoutMs`, then stops; a start that takes longer is aborted, and one
 *   that cannot be aborted is left as is (the caller must suppress the crash
 *   auto-restart, or the aborted server is restarted);
 * - StartFailed (e.g. a failed switch and rollback): resets the failed start,
 *   which disposes its connection and kills its server process.
 */
export async function stopClientOnDeactivation(client: RestartableClient,
  startWaitTimeoutMs = DEFAULT_START_WAIT_TIMEOUT_MS): Promise<void> {
  await client.waitForStop?.();
  if (client.needsStop?.() && client.isRunning && !client.isRunning()
    && !await waitForStartOrAbort(client, startWaitTimeoutMs)) {
    // still starting: stop() would throw
    return;
  }
  if (client.needsStop?.() ?? true) {
    try {
      await client.stop();
    } catch {
      // the client ends stopped even if the shutdown failed or timed out
    }
  } else {
    client.resetFailedStart?.();
  }
}

function sameExecutable(a: ServerExecutable, b: ServerExecutable): boolean {
  return JSON.stringify([a.command, a.args ?? [], a.options ?? null, a.transport ?? null])
    === JSON.stringify([b.command, b.args ?? [], b.options ?? null, b.transport ?? null]);
}

function snapshot(executable: ServerExecutable): ServerExecutable {
  return JSON.parse(JSON.stringify(executable));
}

/**
 * Replaces the contents of `target` with the contents of `source`, keeping the identity of `target`.
 *
 * `LanguageClient` keeps the `Executable` it was constructed with and reads
 * `command`/`args`/`options` from it each time `start()` is called,
 * so updating that object in place is how the next `start()` picks up a different server.
 */
function replaceExecutable(target: ServerExecutable, source: ServerExecutable): void {
  for (const key of Object.keys(target)) {
    delete target[key];
  }
  Object.assign(target, snapshot(source));
}

function errorMessage(e: unknown): string {
  return (e as Error)?.message ?? String(e);
}

/**
 * Restarts only the XML language server when the executable that should be used to launch it
 * (Java or binary) is not the one that is currently configured on the language client.
 */
export class ServerRestarter {

  private queue: Promise<unknown> = Promise.resolve();
  private generation = 0;
  private disposed = false;
  /** whether the last switch failed to start the new server and to restore the previous one */
  private restoreFailed = false;

  /**
   * @param liveExecutable the very same `Executable` object that was given to the `LanguageClient`
   * @param prepareExecutable recomputes the executable from the current settings
   * @param client the language client
   * @param reportError shows an error to the user
   * @param setAutoRestartSuppressed suppresses the error handler's crash auto-restart
   *        while a controlled restart is in flight, so it cannot race the rollback
   *        by restarting the (possibly broken) new server on its own
   * @param startWaitTimeoutMs how long to wait for a start that is in progress
   *        before aborting it, when the server has to be stopped
   */
  constructor(
    private readonly liveExecutable: ServerExecutable,
    private readonly prepareExecutable: () => Promise<ServerExecutable>,
    private readonly client: RestartableClient,
    private readonly reportError: (message: string) => void,
    private readonly setAutoRestartSuppressed?: (suppressed: boolean) => void,
    private readonly startWaitTimeoutMs = DEFAULT_START_WAIT_TIMEOUT_MS) {
  }

  /**
   * Prevents any queued restart from running, e.g. on deactivation.
   * A restart that is in flight stops the server it started.
   *
   * @returns a promise that resolves once no restart is in flight anymore,
   *          so that the caller can then stop the client safely
   */
  public dispose(): Promise<void> {
    this.disposed = true;
    return this.queue.then(() => undefined);
  }

  /**
   * Recomputes the executable and, if it differs from the one in use, restarts the language server with it.
   * Calls are serialized, so rapid setting changes never overlap restarts; a call that is
   * superseded by a newer one while it is still preparing the executable is skipped, since
   * the newer call applies the latest setting.
   *
   * If no server is running because a previous switch failed to start both the new
   * and the previous server, the server is started again even if the executable is unchanged
   * (e.g. the setting was reverted).
   *
   * @returns true if the server was restarted with a different executable,
   *          or started again after such a failed switch
   */
  public restartIfExecutableChanged(): Promise<boolean> {
    const generation = ++this.generation;
    const run = this.queue.then(() => this.doRestart(generation));
    this.queue = run.catch(() => undefined);
    return run;
  }

  /**
   * Called when the client is observed running, e.g. after the server was started
   * again outside the restarter: a previous failed switch no longer needs a retry.
   */
  public notifyClientRunning(): void {
    this.restoreFailed = false;
  }

  private isSuperseded(generation: number): boolean {
    return this.disposed || generation !== this.generation;
  }

  /** Whether the client is still starting or running (as far as it tells). */
  private isStartingOrRunning(): boolean {
    return this.client.needsStop?.() ?? this.client.isRunning?.() ?? false;
  }

  /** Whether the client is known not to need a stop (e.g. stopped, or StartFailed). */
  private isKnownStopped(): boolean {
    return this.client.needsStop !== undefined && !this.client.needsStop();
  }

  /**
   * Stops the client if it is starting or running. `stop()` throws when the
   * client is not running (e.g. StartFailed after a failed start, already
   * stopped, or still starting), so a stopped client is skipped via
   * `needsStop()`, and a start that is in flight (e.g. a crash auto-restart)
   * is awaited first, at most `startWaitTimeoutMs`, then aborted. Any
   * remaining failure (e.g. a start that could not be aborted) is left for
   * the caller to detect.
   */
  private async stopIfNeeded(): Promise<void> {
    if (this.isKnownStopped()) {
      return;
    }
    if (this.client.needsStop?.() && this.client.isRunning && !this.client.isRunning()) {
      // starting: wait for that start (start() returns it) before stopping
      if (!await waitForStartOrAbort(this.client, this.startWaitTimeoutMs)) {
        // still starting: stop() would throw
        return;
      }
      if (this.isKnownStopped()) {
        return;
      }
    }
    try {
      await this.client.stop();
    } catch {
      // fall through: callers check isStartingOrRunning() / attempt start() anyway
    }
  }

  /**
   * Starts the client, first waiting for a stop in progress and resetting it if its previous start failed,
   * so that `start()` actually launches the server instead of returning
   * the cached rejection of that failed start.
   *
   * @throws if the server could not be started, including when it exited
   *         during startup: with the crash auto-restart suppressed, the
   *         client then ends up not running although `start()` resolved
   */
  private async startClient(): Promise<void> {
    // e.g. the Restart Language Server command is stopping the client: start() would throw
    await this.client.waitForStop?.();
    this.client.resetFailedStart?.();
    await this.client.start();
    if (this.client.isRunning && !this.client.isRunning()) {
      throw new Error('the server exited during startup');
    }
  }

  /**
   * After a start, stops the server again if the restarter was disposed meanwhile
   * (e.g. on deactivation), so that no server is left running unattended.
   *
   * @returns true if the restarter was disposed
   */
  private async stopIfDisposed(): Promise<boolean> {
    if (!this.disposed) {
      return false;
    }
    await this.stopIfNeeded();
    return true;
  }

  private async doRestart(generation: number): Promise<boolean> {
    if (this.isSuperseded(generation)) {
      return false;
    }
    let next: ServerExecutable;
    try {
      next = await this.prepareExecutable();
    } catch (e) {
      this.reportError(`Could not switch the XML language server: ${errorMessage(e)}. Keeping the current server.`);
      return false;
    }
    if (this.isSuperseded(generation)) {
      return false;
    }
    if (sameExecutable(this.liveExecutable, next)) {
      return this.restoreFailed && !this.isStartingOrRunning() ? this.retryStart() : false;
    }
    const previous = snapshot(this.liveExecutable);
    this.setAutoRestartSuppressed?.(true);
    try {
      await this.stopIfNeeded();
      if (this.disposed) {
        return false;
      }
      if (this.isStartingOrRunning()) {
        this.reportError('Could not stop the current XML language server, so it was not switched. Please reload VS Code to apply this change.');
        return false;
      }
      replaceExecutable(this.liveExecutable, next);
      try {
        await this.startClient();
        this.restoreFailed = false;
        return !await this.stopIfDisposed();
      } catch (e) {
        this.reportError(`Failed to restart the XML language server: ${errorMessage(e)}. Reverting to the previous server.`);
        replaceExecutable(this.liveExecutable, previous);
        if (this.disposed) {
          return false;
        }
        // After a failed start the client is in the StartFailed state:
        // `stop()` would throw, so stopIfNeeded() skips it, and startClient()
        // resets the failed client so that the rollback `start()` actually
        // launches the previous server.
        await this.stopIfNeeded();
        try {
          await this.startClient();
          this.restoreFailed = false;
          await this.stopIfDisposed();
        } catch (e2) {
          this.restoreFailed = true;
          this.reportError(`Failed to restore the previous XML language server: ${errorMessage(e2)}. Please reload VS Code.`);
        }
        return false;
      }
    } finally {
      this.setAutoRestartSuppressed?.(false);
    }
  }

  /** Starts the server again with the unchanged executable after a failed switch left none running. */
  private async retryStart(): Promise<boolean> {
    this.setAutoRestartSuppressed?.(true);
    try {
      await this.startClient();
      this.restoreFailed = false;
      return !await this.stopIfDisposed();
    } catch (e) {
      this.reportError(`Failed to start the XML language server: ${errorMessage(e)}. Please reload VS Code.`);
      return false;
    } finally {
      this.setAutoRestartSuppressed?.(false);
    }
  }
}
