import * as path from 'path';
import { commands, Extension, extensions, window, workspace, WorkspaceConfiguration } from "vscode";
import { parseVMargs } from '../server/java/javaServerStarter';

export interface ScopeInfo {
  scope: "default" | "global" | "workspace" | "folder";
  configurationTarget: boolean;
}

let vmArgsCache;
let ignoreAutoCloseTags = false;
let ignoreVMArgs = false;
let oldXMLConfig: WorkspaceConfiguration = getXMLConfiguration();
let oldJavaConfig: WorkspaceConfiguration = getJavaConfiguration();

const restartButton = 'Restart Now';
const ignoreButton = 'Ignore'
const restartId = "workbench.action.reloadWindow";
export const IS_WORKSPACE_JDK_ALLOWED = "java.ls.isJdkAllowed";
export const IS_WORKSPACE_JDK_XML_ALLOWED = "java.ls.isJdkXmlAllowed";
export const IS_WORKSPACE_VMARGS_XML_ALLOWED = "java.ls.isVmargsXmlAllowed";
export const xmlServerVmargs = 'xml.server.vmargs';

export function getXMLConfiguration(): WorkspaceConfiguration {
  return getXConfiguration("xml")
}

export function getJavaConfiguration(): WorkspaceConfiguration {
  return getXConfiguration("java");
}

export function getXConfiguration(configName: string) {
  return workspace.getConfiguration(configName);
}

export function onConfigurationChange() {
  if(!ignoreVMArgs) {
    verifyVMArgs();
  }

  if(!ignoreAutoCloseTags) {
    verifyAutoClosing();
  }
}

export function getXMLConfigReloadMessages(
  oldConfig: WorkspaceConfiguration,
  newConfig: WorkspaceConfiguration,
  affectsVmargs: boolean
): string[] {
  const messages: string[] = [];
  if (hasPreferenceChanged(oldConfig, newConfig, "java.home")) { // checks "xml.java.home", not "java.home"
    messages.push("`xml.java.home` path has changed. Please restart VS Code.");
  }
  if (affectsVmargs) {
    messages.push("Arguments to the JVM have changed. Please reload VS Code to apply this change.");
  }
  return messages;
}

export function subscribeJDKChangeConfiguration() {
  return workspace.onDidChangeConfiguration(params => {

    //handle "xml.*" reload-requiring changes (xml.server.preferBinary only restarts the server, see extension.ts)
    if(params.affectsConfiguration("xml")) {
      const newXMLConfig = getXMLConfiguration();
      for (const message of getXMLConfigReloadMessages(oldXMLConfig, newXMLConfig, params.affectsConfiguration("xml.server.vmargs"))) {
        createReloadWindowMessage(message);
      }
      // update to newest version of config
      oldXMLConfig = newXMLConfig;
      return;
    }

    //handle "java.home" change
    if(oldXMLConfig.get("java.home") == null) { // if "xml.java.home" exists, dont even look at "java.home"
      if(params.affectsConfiguration("java")) {
        const newJavaConfig = getJavaConfiguration();
        //don't need to handle reload message if redhat.java extension exists (it will handle it)
        const redhatJavaExtension: Extension<any> = extensions.getExtension("redhat.java");
        const isJavaExtensionActive: boolean = redhatJavaExtension != null && redhatJavaExtension.isActive;
        if(!isJavaExtensionActive && hasPreferenceChanged(oldJavaConfig, newJavaConfig, "home")) { // checks "java.home"
          createReloadWindowMessage("`java.home` path has changed. Please restart VS Code.");
        }
        oldJavaConfig = newJavaConfig;
      }
      return;
    }
  });
}

function hasPreferenceChanged(oldConfig: WorkspaceConfiguration, newConfig: WorkspaceConfiguration, preference: string) {
  return oldConfig.get(preference) != newConfig.get(preference);
}

function createReloadWindowMessage(message: string) : string{
  window.showWarningMessage(message, restartButton, ignoreButton).then((selection) => {
    if (restartButton === selection) {
      commands.executeCommand(restartId);
    }
  });

  return ignoreButton;
}

function verifyVMArgs() {
  const currentVMArgs = workspace.getConfiguration("xml.server").get("vmargs");
  if(vmArgsCache != undefined) {
    if(vmArgsCache != currentVMArgs) {
      const selection = createReloadWindowMessage("XML Language Server configuration changed, please restart VS Code.");
      if(selection == ignoreButton) {
        ignoreVMArgs = true;
      }
    }
  }
  else {
    vmArgsCache = currentVMArgs;
  }
}

function verifyAutoClosing() {
  const configXML = workspace.getConfiguration();
  const closeTags = configXML.get("xml.completion.autoCloseTags");
  const closeBrackets = configXML.get("[xml]")["editor.autoClosingBrackets"];
  if (closeTags && closeBrackets != "never") {
    window.showWarningMessage(
      "The [xml].editor.autoClosingBrackets setting conflicts with xml.completion.autoCloseTags. It's recommended to disable it.",
      "Disable",
      ignoreButton).then((selection) => {
        if (selection == "Disable") {
          const scopeInfo : ScopeInfo = getScopeLevel("", "[xml]");
          workspace.getConfiguration().update("[xml]", { "editor.autoClosingBrackets": "never" }, scopeInfo.configurationTarget).then(
            () => console.log('[xml].editor.autoClosingBrackets globally set to never'),
            (error) => console.log(error)
          );
        }
        else if(selection == "Ignore") {
          ignoreAutoCloseTags = true;
        }
      });
  }
}

function getScopeLevel(configurationKey : string, key : string) : ScopeInfo{
  const configXML = workspace.getConfiguration(configurationKey);
  const result = configXML.inspect(key);
  let scope, configurationTarget;
  if(result.workspaceFolderValue == undefined) {
    if(result.workspaceValue == undefined) {
      if(result.globalValue == undefined) {
        scope = "default"
        configurationTarget = true;
      }
      else {
        scope = "global";
        configurationTarget = true;
      }
    }
    else {
      scope = "workspace";
      configurationTarget = false;
    }
  }
  else {
    scope = "folder";
    configurationTarget = undefined;
  }
  const scopeInfo : ScopeInfo = {"scope": scope, "configurationTarget": configurationTarget};
  return scopeInfo;
}

export function getKey(prefix, storagePath, value) {
  const workspacePath = path.resolve(storagePath + '/jdt_ws');
  if (workspace.name !== undefined) {
    return `${prefix}::${workspacePath}::${value}`;
  }
  else {
    return `${prefix}::${value}`;
  }
}

export function getJavaagentFlag(vmargs: string): null | {
  settingName: string, settingValue: string
} {
  const javaagent = '-javaagent:';
  const agentpath = '-agentpath:';
  const parsedArgs = [];
  parseVMargs(parsedArgs, vmargs);
  for (const arg of parsedArgs) {
    if (arg.startsWith(javaagent)) {
      return {
        settingName: javaagent,
        settingValue: arg.substring(javaagent.length)
      };
    }
    if (arg.startsWith(agentpath)) {
      return {
        settingName: agentpath,
        settingValue: arg.substring(agentpath.length)
      };
    }
  }
  return null;
}

/**
 * Returns a json object with key 'xml' and a json object value that
 * holds all xml. settings.
 *
 * Returns: {
 *            'xml': {...}
 *          }
 */
export function getXMLSettings(javaHome: string | undefined, logfile: string, externalXmlSettings: any): JSON {
  const configXML = workspace.getConfiguration().get('xml');
  let xml;
  if (!configXML) { //Set default preferences if not provided
    const defaultValue =
    {
      xml: {
        trace: {
          server: 'verbose'
        },
        logs: {
          client: true
        },
        format: {
          enabled: true,
          splitAttributes: 'preserve'
        },
        completion: {
          autoCloseTags: false
        }
      }
    }
    xml = defaultValue;
  } else {
    const x = JSON.stringify(configXML); //configXML is not a JSON type
    xml = { "xml": JSON.parse(x) };
  }
  xml['xml']['logs']['file'] = logfile;
  xml['xml']['useCache'] = true;
  xml['xml']['java']['home'] = javaHome;
  xml['xml']['format']['trimFinalNewlines'] = workspace.getConfiguration('files').get('trimFinalNewlines', true);
  xml['xml']['format']['trimTrailingWhitespace'] = workspace.getConfiguration('files').get('trimTrailingWhitespace', false);
  xml['xml']['format']['insertFinalNewline'] = workspace.getConfiguration('files').get('insertFinalNewline', false);
  xml['xml']['linkedEditingEnabled'] = workspace.getConfiguration('editor')['linkedEditing'] || false;
  xml['xml']['telemetry'] = {
    enabled: workspace.getConfiguration('redhat.telemetry').get('enabled', false)
  };

  // Check workspace trust
  const isWorkspaceTrusted = (workspace as any).isTrusted;
  if (isWorkspaceTrusted !== undefined && !isWorkspaceTrusted) {
    xml['xml']['validation']['resolveExternalEntities'] = false;
    xml['xml']['downloadExternalResources']['enabled'] = false;
  } else {
    xml['xml']['validation']['resolveExternalEntities'] = workspace.getConfiguration('xml').get('validation.resolveExternalEntities', false);
    xml['xml']['downloadExternalResources']['enabled'] = workspace.getConfiguration('xml').get('downloadExternalResources.enabled', false);
  }

  //applying externalXmlSettings to the xmlSettings
  externalXmlSettings.xmlCatalogs.forEach(catalog => {
    if (!xml['xml']['catalogs'].includes(catalog)) {
      xml['xml']['catalogs'].push(catalog);
    }
  })
  externalXmlSettings.xmlFileAssociations.forEach(element => {
    if (!xml['xml']['fileAssociations'].some(fileAssociation => fileAssociation.pattern === element.pattern)) {
      xml['xml']['fileAssociations'].push(element);
    }
  });

  return xml;
}