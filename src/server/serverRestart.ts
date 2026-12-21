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

  /**
   * @param liveExecutable the very same `Executable` object that was given to the `LanguageClient`
   * @param prepareExecutable recomputes the executable from the current settings
   * @param client the language client
   * @param reportError shows an error to the user
   * @param setAutoRestartSuppressed suppresses the error handler's crash auto-restart
   *        while a controlled restart is in flight, so it cannot race the rollback
   *        by restarting the (possibly broken) new server on its own
   * @param onServerStarted called after every successful start of the server
   *        (the new one or, after a failed start, the restored previous one),
   *        e.g. to re-register client request handlers that the client's
   *        built-in features override on each start
   */
  constructor(
    private readonly liveExecutable: ServerExecutable,
    private readonly prepareExecutable: () => Promise<ServerExecutable>,
    private readonly client: RestartableClient,
    private readonly reportError: (message: string) => void,
    private readonly setAutoRestartSuppressed?: (suppressed: boolean) => void,
    private readonly onServerStarted?: () => void) {
  }

  /** Prevents any queued or in-flight restart from (re)starting the server, e.g. on deactivation. */
  public dispose(): void {
    this.disposed = true;
  }

  /**
   * Recomputes the executable and, if it differs from the one in use, restarts the language server with it.
   * Calls are serialized, so rapid setting changes never overlap restarts; a call that is
   * superseded by a newer one while it is still preparing the executable is skipped, since
   * the newer call applies the latest setting.
   *
   * @returns true if the server was restarted with a different executable
   */
  public restartIfExecutableChanged(): Promise<boolean> {
    const generation = ++this.generation;
    const run = this.queue.then(() => this.doRestart(generation));
    this.queue = run.catch(() => undefined);
    return run;
  }

  private isSuperseded(generation: number): boolean {
    return this.disposed || generation !== this.generation;
  }

  /**
   * Stops the client if it is running. `stop()` throws when the client is not
   * running (e.g. StartFailed after a failed start, or already stopped), so
   * that case is skipped via `needsStop()` and any remaining failure is left
   * for the caller to detect via `isRunning()`.
   */
  private async stopIfNeeded(): Promise<void> {
    if (this.client.needsStop && !this.client.needsStop()) {
      return;
    }
    try {
      await this.client.stop();
    } catch {
      // fall through: callers check isRunning() / attempt start() anyway
    }
  }

  /**
   * Starts the client, first resetting it if its previous start failed,
   * so that `start()` actually launches the server instead of returning
   * the cached rejection of that failed start.
   */
  private async startClient(): Promise<void> {
    this.client.resetFailedStart?.();
    await this.client.start();
    try {
      this.onServerStarted?.();
    } catch (e) {
      // the server did start: do not turn this into a failed start / rollback
      this.reportError(`The XML language server was restarted, but setting it up failed: ${errorMessage(e)}. Please reload VS Code.`);
    }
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
    if (this.isSuperseded(generation) || sameExecutable(this.liveExecutable, next)) {
      return false;
    }
    const previous = snapshot(this.liveExecutable);
    this.setAutoRestartSuppressed?.(true);
    try {
      await this.stopIfNeeded();
      if (this.disposed) {
        return false;
      }
      if (this.client.isRunning?.()) {
        this.reportError('Could not stop the current XML language server, so it was not switched. Please reload VS Code to apply this change.');
        return false;
      }
      replaceExecutable(this.liveExecutable, next);
      try {
        await this.startClient();
        return true;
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
        } catch (e2) {
          this.reportError(`Failed to restore the previous XML language server: ${errorMessage(e2)}. Please reload VS Code.`);
        }
        return false;
      }
    } finally {
      this.setAutoRestartSuppressed?.(false);
    }
  }
}
