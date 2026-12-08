'use strict';

import * as vscode from 'vscode';
import * as path from 'path';
import * as os from 'os';
import * as ClientCommandConstants from './commands/clientCommandConstants';
import * as glob from 'glob';
import { enforceUnixPathSep } from './utils/fileUtils';

let existingExtensions: Array<string>;

function expandHome(p: string): string {
	if (p === '~') {
		return os.homedir();
	}
	if (p.startsWith('~/') || p.startsWith('~\\')) {
		return path.join(os.homedir(), p.slice(2));
	}
	return p;
}

export function collectXmlJavaExtensions(extensions: readonly vscode.Extension<any>[], jars: string[]): string[] {
	const result = [];
	if (extensions && extensions.length) {
		for (const extension of extensions) {
			const contributesSection = extension.packageJSON['contributes'];
			if (contributesSection) {
				const xmlJavaExtensions = contributesSection['xml.javaExtensions'];
				if (Array.isArray(xmlJavaExtensions) && xmlJavaExtensions.length) {
					for (const xmLJavaExtensionPath of xmlJavaExtensions) {
						result.push(...glob.sync(enforceUnixPathSep(path.resolve(extension.extensionPath, xmLJavaExtensionPath))));
					}
				}
			}
		}
	}
	for (const extension of jars) {
		result.push(...glob.sync(enforceUnixPathSep(expandHome(extension))));
	}
	// Make a copy of extensions:
	existingExtensions = result.slice();
	return result;
}

export function onExtensionChange(extensions: readonly vscode.Extension<any>[], jars: string[]) {
	if (!existingExtensions) {
		return;
	}
	const oldExtensions = new Set(existingExtensions.slice());
	const newExtensions = collectXmlJavaExtensions(extensions, jars);
	let hasChanged = ( oldExtensions.size !== newExtensions.length);
	if (!hasChanged) {
		for (const newExtension of newExtensions) {
			if (!oldExtensions.has(newExtension)) {
				hasChanged = true;
				break;
			}
		}
	}

	if (hasChanged) {
		const msg = `Extensions to the XML Language Server changed, reloading ${vscode.env.appName} is required for the changes to take effect.`;
		const action = 'Reload';
		const restartId = ClientCommandConstants.RELOAD_WINDOW;
		vscode.window.showWarningMessage(msg, action).then((selection) => {
			if (action === selection) {
				vscode.commands.executeCommand(restartId);
			}
		});
	}
}
