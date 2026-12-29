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
import { WorkspaceConfiguration } from 'vscode';
import { getXMLConfigReloadMessages } from '../settings/settings';

function createMockConfig(values: Record<string, unknown>): WorkspaceConfiguration {
  return {
    get<T>(section: string, defaultValue?: T): T | undefined {
      return (section in values ? values[section] : defaultValue) as T | undefined;
    },
    has(section: string): boolean {
      return section in values;
    },
    inspect() {
      return undefined;
    },
    async update() {
      // no-op
    }
  } as WorkspaceConfiguration;
}

suite('XML Settings Reload Prompt', function () {

  test('does not prompt reload when xml.server.preferBinary changes (the server is restarted instead)', function () {
    const falseToTrue = getXMLConfigReloadMessages(
      createMockConfig({ 'java.home': null, 'server.preferBinary': false }),
      createMockConfig({ 'java.home': null, 'server.preferBinary': true }), false);
    assert.deepStrictEqual(falseToTrue, []);
    const trueToFalse = getXMLConfigReloadMessages(
      createMockConfig({ 'java.home': null, 'server.preferBinary': true }),
      createMockConfig({ 'java.home': null, 'server.preferBinary': false }), false);
    assert.deepStrictEqual(trueToFalse, []);
  });

  test('does not prompt reload for unrelated setting changes', function () {
    const oldConfig = createMockConfig({ 'java.home': null, 'server.preferBinary': false, 'format.enabled': true });
    const newConfig = createMockConfig({ 'java.home': null, 'server.preferBinary': false, 'format.enabled': false });
    const messages = getXMLConfigReloadMessages(oldConfig, newConfig, false);
    assert.deepStrictEqual(messages, []);
  });

  test('still prompts reload when xml.java.home or xml.server.vmargs changes', function () {
    const oldConfig = createMockConfig({ 'java.home': '/jdk11', 'server.preferBinary': false });
    const newConfig = createMockConfig({ 'java.home': '/jdk17', 'server.preferBinary': false });
    const messages = getXMLConfigReloadMessages(oldConfig, newConfig, true);
    assert.strictEqual(messages.length, 2);
    assert.ok(messages[0].includes('xml.java.home'));
    assert.ok(messages[1].includes('JVM'));
  });
});
