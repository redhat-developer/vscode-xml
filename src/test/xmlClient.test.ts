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
import * as os from 'os';
import * as path from 'path';
import { Executable, LanguageClient, State } from 'vscode-languageclient/node';
import { resetFailedStart } from '../client/xmlClient';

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
});
