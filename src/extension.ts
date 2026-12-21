/**
 *  Copyright (c) 2018 Red Hat, Inc. and others.
 *  All rights reserved. This program and the accompanying materials
 *  are made available under the terms of the Eclipse Public License v2.0
 *  which accompanies this distribution, and is available at
 *  https://www.eclipse.org/legal/epl-v20.html
 *
 *  Contributors:
 *  Red Hat Inc. - initial API and implementation
 *  Microsoft Corporation - Auto Closing Tags
 */

import * as fs from 'fs-extra';
import { ConfigurationTarget, ExtensionContext, Uri, commands, extensions, languages, window, workspace } from "vscode";
import { State } from 'vscode-languageclient';
import { Executable, LanguageClient } from 'vscode-languageclient/node';
import { XMLExtensionApi } from './api/xmlExtensionApi';
import { getXmlExtensionApiImplementation } from './api/xmlExtensionApiImplementation';
import { cleanUpHeapDumps, setAutoRestartSuppressed } from './client/clientErrorHandler';
import { getIndentationRules } from './client/indentation';
import { activateXmlEncodingDetection } from './client/xmlEncoding';
import { XML_SUPPORTED_LANGUAGE_IDS, startLanguageClient, toRestartableClient } from './client/xmlClient';
import { suggestWorkspaceIndexIfNeeded } from './client/workspaceIndexSuggestion';
import { registerClientOnlyCommands } from './commands/registerCommands';
import { collectXmlJavaExtensions } from './plugin';
import * as requirements from './server/requirements';
import { ServerRestarter, stopClientOnDeactivation } from './server/serverRestart';
import { prepareExecutable } from './server/serverStarter';
import { ExternalXmlSettings } from "./settings/externalXmlSettings";
import { getXMLConfiguration } from './settings/settings';
import * as Telemetry from './telemetry';

let languageClient: LanguageClient;
let activeServerRestarter: ServerRestarter | undefined;

export async function activate(context: ExtensionContext): Promise<XMLExtensionApi> {

  await Telemetry.startTelemetry(context);

  registerClientOnlyCommands(context);

  // Update indentation rules for all language which are XML.
  XML_SUPPORTED_LANGUAGE_IDS.forEach((languageId: string) => {
    languages.setLanguageConfiguration(languageId, getIndentationRules());
  });

  // Register in the context 'xml.supportedLanguageIds' to use it in command when condition in package.json
  commands.executeCommand('setContext', 'xml.supportedLanguageIds', XML_SUPPORTED_LANGUAGE_IDS);

  // XML markup language IDs (excludes non-XML grammar syntaxes like RNC and DTD)
  const xmlMarkupLanguageIds = XML_SUPPORTED_LANGUAGE_IDS.filter(id => id !== 'rnc' && id !== 'dtd');
  commands.executeCommand('setContext', 'xml.xmlMarkupLanguageIds', xmlMarkupLanguageIds);

  // Register 'xml.grammarFileExtensions' context for grammar file detection in menus
  commands.executeCommand('setContext', 'xml.grammarFileExtensions', ['.xsd', '.dtd', '.rng', '.rnc']);

  // Detect XML encoding from prolog and reopen with correct encoding if needed
  activateXmlEncodingDetection(context, XML_SUPPORTED_LANGUAGE_IDS);

  let requirementsData: requirements.RequirementsData;
  try {
    requirementsData = await requirements.resolveRequirements(context);
  } catch (error) {
    if (!workspace.getConfiguration('xml').get('server.preferBinary') && error.message !== requirements.NO_JAVA_FOUND) {
      const USE_BINARY = 'Always use binary server';
      void window.showWarningMessage(error.message + ' The binary server will be used instead. Please consider downloading and installing a recent Java runtime, or configuring vscode-xml to always use the binary server.', USE_BINARY, error.label) //
        .then(button => {
          if (button === error.label) {
            commands.executeCommand('vscode.open', error.openUrl);
          } else if (button === USE_BINARY) {
            workspace.getConfiguration('xml').update('server.preferBinary', true, ConfigurationTarget.Global);
          }
        });
    }
    requirementsData = {} as requirements.RequirementsData;
  }

  const storageUri = context.storageUri ?? context.globalStorageUri;
  const logfile = Uri.joinPath(storageUri, 'lemminx.log').fsPath;
  await fs.ensureDir(context.globalStorageUri.fsPath);
  await cleanUpHeapDumps(context);

  const externalXmlSettings: ExternalXmlSettings = new ExternalXmlSettings();

  // Switching `xml.server.preferBinary` only restarts the XML language server (no window reload needed).
  // The listener is registered before the server is prepared/started so that a toggle
  // during activation is not lost: it is replayed once the restarter exists.
  const serverRestarterRef: { current?: ServerRestarter } = {};
  let restartPending = false;
  context.subscriptions.push(workspace.onDidChangeConfiguration(e => {
    if (e.affectsConfiguration('xml.server.preferBinary')) {
      if (serverRestarterRef.current) {
        void serverRestarterRef.current.restartIfExecutableChanged();
      } else {
        restartPending = true;
      }
    }
  }));

  const serverOptions: Executable = await prepareExecutable(
    requirementsData, collectXmlJavaExtensions(extensions.all, getXMLConfiguration().get("extension.jars", [])), context);

  languageClient = await startLanguageClient(context, serverOptions, logfile, externalXmlSettings, requirementsData);

  // `serverOptions` is the very object the language client launches the server from, so the restarter updates it in place.
  const client = languageClient;
  const serverRestarter = new ServerRestarter(
    serverOptions,
    () => prepareExecutable(requirementsData, collectXmlJavaExtensions(extensions.all, getXMLConfiguration().get("extension.jars", [])), context),
    toRestartableClient(client),
    message => { void window.showErrorMessage(message); },
    setAutoRestartSuppressed);
  context.subscriptions.push(client.onDidChangeState(e => {
    if (e.newState === State.Running) {
      serverRestarter.notifyClientRunning();
    }
  }));
  serverRestarterRef.current = serverRestarter;
  activeServerRestarter = serverRestarter;
  context.subscriptions.push(serverRestarter);
  if (restartPending) {
    void serverRestarter.restartIfExecutableChanged();
  }

  suggestWorkspaceIndexIfNeeded(context);

  return getXmlExtensionApiImplementation(languageClient, logfile, externalXmlSettings, requirementsData);
}

export async function deactivate(): Promise<void> {
  // let an in-flight server restart finish (it stops the server it started once disposed)
  // before stopping the client, which cannot be stopped while it is starting
  await activeServerRestarter?.dispose();
  activeServerRestarter = undefined;
  if (languageClient) {
    const client = languageClient;
    languageClient = undefined;
    // the client may be starting, stopping, or have failed to start, where `stop()` throws
    await stopClientOnDeactivation(toRestartableClient(client));
  }
}
