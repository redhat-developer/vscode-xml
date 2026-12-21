import { TelemetryEvent } from '@redhat-developer/vscode-redhat-telemetry/lib';
import { commands, ExtensionContext, extensions, Position, TextDocument, TextEditor, Uri, window, workspace } from 'vscode';
import { Command, ConfigurationParams, DidChangeConfigurationNotification, DocumentFilter, ExecuteCommandParams, LanguageClientOptions, MessageType, NotificationType, RequestType, RevealOutputChannelOn, State } from "vscode-languageclient";
import { Executable, LanguageClient } from 'vscode-languageclient/node';
import { registerClientServerCommands } from '../commands/registerCommands';
import * as ServerCommandConstants from '../commands/serverCommandConstants';
import { onExtensionChange } from '../plugin';
import { RequirementsData } from "../server/requirements";
import { RestartableClient, stopClientOnDeactivation } from "../server/serverRestart";
import { ExternalXmlSettings } from "../settings/externalXmlSettings";
import { getXMLConfiguration, getXMLSettings, onConfigurationChange, subscribeJDKChangeConfiguration } from "../settings/settings";
import * as Telemetry from '../telemetry';
import { ClientErrorHandler, setAutoRestartSuppressed } from './clientErrorHandler';
import { getLanguageParticipants } from './languageParticipants';
import { activateAutoInsertion, AutoInsertResult } from './autoInsertion';

const languageParticipants = getLanguageParticipants();

const XML_SUPPORTED_DOCUMENT_SELECTORS = languageParticipants.documentSelector;
export const XML_SUPPORTED_LANGUAGE_IDS: string[] = XML_SUPPORTED_DOCUMENT_SELECTORS
  .map(l => {
    if (l as DocumentFilter) {
      return (l as DocumentFilter).language;
    }
    return l as string;
  });

const ExecuteClientCommandRequest: RequestType<ExecuteCommandParams, any, void> = new RequestType('xml/executeClientCommand');

interface AutoInsertParams {
  kind: 'autoQuote' | 'autoClose';
  textDocument: { uri: string };
  position: { line: number; character: number };
}

const AutoInsertRequest: RequestType<AutoInsertParams, AutoInsertResult, any> = new RequestType('xml/autoInsert');

interface ActionableMessage {
  severity: MessageType;
  message: string;
  data?: any;
  commands?: Command[];
}

const ActionableNotification = new NotificationType<ActionableMessage>('xml/actionableNotification');

let languageClient: LanguageClient;

export async function startLanguageClient(context: ExtensionContext, executable: Executable, logfile: string, externalXmlSettings: ExternalXmlSettings, requirementsData: RequirementsData): Promise<LanguageClient> {

  const languageClientOptions: LanguageClientOptions = getLanguageClientOptions(logfile, externalXmlSettings, requirementsData, context);
  languageClient = new LanguageClient('xml', 'XML Support', executable, languageClientOptions);
  //In vscode-languageclient version 9.0.0, inline completion (textDocument/inlineCompletion) is a proposed feature
  // TODO remove registerProposedFeatures once upgraded to 10.x
  languageClient.registerProposedFeatures();
  languageClient.onDidChangeState(e => {
    // Notify that XML language client is started / stoped
    commands.executeCommand('setContext', 'XMLLSReady', e.newState == State.Running);
  });

  languageClient.onTelemetry(async (e: TelemetryEvent) => {
    if (e.name === Telemetry.SERVER_INITIALIZED_EVT) {
      e.properties[Telemetry.SETTINGS_EVT] = {
        preferBinary: (getXMLConfiguration()['server']['preferBinary'] as boolean)
      };
      return Telemetry.sendTelemetry(Telemetry.STARTUP_EVT, e.properties);
    } else {
      return Telemetry.sendTelemetry(e.name, e.properties);
    }
  });

  await languageClient.start();

  // ---

  //Detect JDK configuration changes
  context.subscriptions.push(subscribeJDKChangeConfiguration());

  setupActionableNotificationListener(languageClient);

  // Handler for 'xml/executeClientCommand` request message that executes a command on the client
  languageClient.onRequest(ExecuteClientCommandRequest, async (params: ExecuteCommandParams) => {
    return await commands.executeCommand(params.command, ...params.arguments);
  });

  registerClientServerCommands(context, languageClient);

  // Setup auto-insertion (autoClose tags + autoQuote attributes)
  const autoInsertProvider = (kind: 'autoQuote' | 'autoClose', document: TextDocument, position: Position) => {
    const param: AutoInsertParams = {
      kind,
      textDocument: languageClient.code2ProtocolConverter.asTextDocumentIdentifier(document),
      position: languageClient.code2ProtocolConverter.asPosition(position)
    };
    return languageClient.sendRequest(AutoInsertRequest, param);
  };
  context.subscriptions.push(activateAutoInsertion(autoInsertProvider, { xml: true, xsl: true }, ServerCommandConstants.AUTO_CLOSE_TAGS, ServerCommandConstants.AUTO_CREATE_QUOTES));

  if (extensions.onDidChange) {// Theia doesn't support this API yet
    context.subscriptions.push(extensions.onDidChange(() => {
      onExtensionChange(extensions.all, getXMLConfiguration().get("extension.jars", []));
    }));
  }

  const onDidGrantWorkspaceTrust = (workspace as any).onDidGrantWorkspaceTrust;
  if (onDidGrantWorkspaceTrust !== undefined) {
    context.subscriptions.push(onDidGrantWorkspaceTrust(() => {
      languageClient.sendNotification(DidChangeConfigurationNotification.type, { settings: getXMLSettings(requirementsData.java_home, logfile, externalXmlSettings) });
      workspace.getConfiguration('xml').update('downloadExternalResources.enabled', true); //set back to default setting
    }));
  }

  return languageClient;
}

/**
 * Answers the server's `workspace/configuration` requests: resolves
 * `xml.format.insertSpaces`/`xml.format.tabSize` from the active editor and
 * scoped settings with the document's languageId.
 *
 * Used as the client's `workspace.configuration` middleware: the client's
 * built-in configuration feature registers the request handler on every
 * (re)start of the server, including its crash auto-restart, and delegates
 * to this middleware.
 */
function resolveConfiguration(params: ConfigurationParams): unknown[] {
  const result: any[] = [];
  const activeEditor: TextEditor | undefined = window.activeTextEditor;
  for (const item of params.items) {
    const scopeUri = item.scopeUri ? Uri.parse(item.scopeUri) : undefined;
    const isActiveDocument = activeEditor && scopeUri
      && activeEditor.document.uri.toString() === scopeUri.toString();
    if (isActiveDocument && item.section === "xml.format.insertSpaces") {
      result.push(activeEditor.options.insertSpaces);
    } else if (isActiveDocument && item.section === "xml.format.tabSize") {
      result.push(activeEditor.options.tabSize);
    } else if (scopeUri) {
      const doc = workspace.textDocuments.find(
        d => d.uri.toString() === scopeUri.toString());
      const scope = doc
        ? { uri: scopeUri, languageId: doc.languageId }
        : scopeUri;
      if (!item.section) {
        result.push(workspace.getConfiguration(undefined, scope));
      } else {
        const lastDot = item.section.lastIndexOf('.');
        const sectionPrefix = lastDot > 0 ? item.section.substring(0, lastDot) : undefined;
        const key = lastDot > 0 ? item.section.substring(lastDot + 1) : item.section;
        result.push(workspace.getConfiguration(sectionPrefix, scope).get(key));
      }
    } else {
      result.push(workspace.getConfiguration().get(item.section));
    }
  }
  return result;
}

/**
 * Makes the language client startable again after a failed start.
 *
 * After a failed start (`State.StartFailed`), `vscode-languageclient` (10.x)
 * keeps the rejected start promise and returns it from every later `start()`
 * without launching the server, and offers no public way to reset that state
 * (`stop()` throws in StartFailed). This clears that cached promise.
 *
 * When the server answered `initialize` with an error, the client also keeps
 * the connection to that server (its own `stop()` fails while starting), and
 * that connection closing later would be handled as a crash of the server that
 * is running by then. So the stale connection is disposed (a disposed
 * connection reports no close) and its server process, if still known, is
 * terminated.
 *
 * If the client's internals change, this only logs a warning and `start()`
 * keeps failing, which callers report to the user.
 */
export function resetFailedStart(client: LanguageClient): void {
  if (client.state !== State.StartFailed) {
    return;
  }
  const internal = client as unknown as {
    _onStart?: Promise<void>;
    _connection?: { dispose(): void };
    _serverProcess?: { kill(): boolean };
  };
  if (!('_onStart' in internal)) {
    client.warn('Cannot reset the failed start of the XML language server: unsupported vscode-languageclient version.', undefined, false);
    return;
  }
  if (!('_connection' in internal) || !('_serverProcess' in internal)) {
    client.warn('Cannot clean up the failed start of the XML language server: unsupported vscode-languageclient version. The failed server may keep running.', undefined, false);
  }
  try {
    internal._connection?.dispose();
  } catch {
    // the connection may already be closed
  }
  internal._connection = undefined;
  try {
    internal._serverProcess?.kill();
  } catch {
    // the process may already be gone
  }
  internal._serverProcess = undefined;
  internal._onStart = undefined;
}

/**
 * Resolves once a stop of the client that is in progress has completed.
 *
 * `vscode-languageclient` reports a stopping client as `State.Stopped`, but its
 * `start()` throws until the stop has completed. `stop()` returns the pending
 * stop in that case (and returns at once if the client is already stopped).
 */
export async function waitForPendingStop(client: LanguageClient): Promise<void> {
  if (client.state !== State.Stopped) {
    return;
  }
  try {
    await client.stop();
  } catch {
    // the pending stop failed: the client still ends stopped
  }
}

/** How long {@link abortStart} waits for the client to handle the terminated server. */
export const DEFAULT_ABORT_START_GRACE_MS = 5000;

/**
 * Aborts a start of the client that is in progress (e.g. a server that never
 * answers `initialize`) and makes the client startable again.
 *
 * `vscode-languageclient` (10.x) has no time limit on `initialize`, no public way
 * to cancel a start, and its `stop()` throws while starting. So this terminates
 * the server process being started: its connection closes, which rejects the
 * pending `initialize` and fails the start, and the client leaves the starting
 * state (StartFailed, which is then reset, or stopped).
 *
 * The caller must suppress the crash auto-restart ({@link setAutoRestartSuppressed}),
 * or the client restarts the terminated server.
 *
 * If the client's internals change, the process cannot be terminated, or the
 * client is still starting after `graceMs`, this logs a warning and resolves
 * with false: the client is then still starting.
 *
 * @returns true if the client is no longer starting
 */
export async function abortStart(client: LanguageClient, graceMs = DEFAULT_ABORT_START_GRACE_MS): Promise<boolean> {
  // read on each use: the state changes while waiting
  const state = (): State => client.state;
  if (state() !== State.Starting) {
    return true;
  }
  const internal = client as unknown as { _serverProcess?: { kill(): boolean }; _connection?: unknown };
  const serverProcess = internal._serverProcess;
  let killed = false;
  try {
    killed = serverProcess?.kill() ?? false;
  } catch {
    // reported below
  }
  if (killed) {
    // Wait until the client has handled the closed connection (it then forgets it),
    // not only until the start failed: its close handling would otherwise run
    // later and tear down the connection of the next server that is started.
    const end = Date.now() + graceMs;
    while ((state() === State.Starting || internal._connection !== undefined) && Date.now() < end) {
      await new Promise(resolve => setTimeout(resolve, 20));
    }
  }
  if (state() === State.StartFailed) {
    resetFailedStart(client);
  }
  if (state() === State.Starting) {
    client.warn(killed
      ? 'Cannot abort the start of the XML language server: it was terminated but the client is still starting.'
      : 'Cannot abort the start of the XML language server: its process is not known or cannot be terminated.',
      undefined, false);
    return false;
  }
  return true;
}

/**
 * Stops the client on deactivation without throwing (see {@link stopClientOnDeactivation}).
 *
 * The crash auto-restart is suppressed first, and stays suppressed since the
 * extension is going away: a start in progress that does not complete in time is
 * aborted by terminating its server, and the error handler would otherwise
 * restart that server.
 */
export async function stopLanguageClientOnDeactivation(client: LanguageClient, startWaitTimeoutMs?: number): Promise<void> {
  setAutoRestartSuppressed(true);
  await stopClientOnDeactivation(toRestartableClient(client), startWaitTimeoutMs);
}

/** Adapts the language client for the server restarter and for deactivation. */
export function toRestartableClient(client: LanguageClient): RestartableClient {
  return {
    start: () => client.start(),
    stop: () => client.stop(),
    isRunning: () => client.isRunning(),
    needsStop: () => client.needsStop(),
    resetFailedStart: () => resetFailedStart(client),
    waitForStop: () => waitForPendingStop(client),
    abortStart: () => abortStart(client)
  };
}

export function getLanguageClientOptions(
  logfile: string,
  externalXmlSettings: ExternalXmlSettings,
  requirementsData: RequirementsData,
  context: ExtensionContext): LanguageClientOptions {
  return {
    // Register the server for xml, xsl, dtd, svg
    documentSelector: XML_SUPPORTED_DOCUMENT_SELECTORS,
    revealOutputChannelOn: RevealOutputChannelOn.Never,
    //wrap with key 'settings' so it can be handled same a DidChangeConfiguration
    initializationOptions: {
      settings: getXMLSettings(requirementsData.java_home, logfile, externalXmlSettings),
      extendedClientCapabilities: {
        codeLens: {
          codeLensKind: {
            valueSet: [
              'references',
              'association',
              'open.uri'
            ]
          }
        },
        actionableNotificationSupport: true,
        openSettingsCommandSupport: true,
        bindingWizardSupport: true,
        triggerSuggestCommandSupport: true
      }
    },
    errorHandler: new ClientErrorHandler('XML', context),
    synchronize: {
      //preferences starting with these will trigger didChangeConfiguration
      configurationSection: ['xml', '[xml]', 'files.trimFinalNewlines', 'files.trimTrailingWhitespace', 'files.insertFinalNewline', 'editor.linkedEditing']
    },
    middleware: {
      workspace: {
        configuration: (params: ConfigurationParams) => resolveConfiguration(params),
        didChangeConfiguration: () => {
          const result = languageClient.sendNotification(DidChangeConfigurationNotification.type, { settings: getXMLSettings(requirementsData.java_home, logfile, externalXmlSettings) });
          onConfigurationChange();
          return result;
        }
      }
    }
  } as LanguageClientOptions;
}

function setupActionableNotificationListener(languageClient: LanguageClient): void {
  languageClient.onNotification(ActionableNotification, (notification: ActionableMessage) => {
    let show = null;
    switch (notification.severity) {
      case MessageType.Info:
        show = window.showInformationMessage;
        break;
      case MessageType.Warning:
        show = window.showWarningMessage;
        break;
      case MessageType.Error:
        show = window.showErrorMessage;
        break;
    }
    if (!show) {
      return;
    }
    const titles: string[] = notification.commands.map(a => a.title);
    show(notification.message, ...titles).then((selection) => {
      for (const action of notification.commands) {
        if (action.title === selection) {
          const args: any[] = (action.arguments) ? action.arguments : [];
          commands.executeCommand(action.command, ...args);
          break;
        }
      }
    });
  });
}
