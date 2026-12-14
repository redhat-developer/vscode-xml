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
import { getEncodingToReopenWith, parseXmlEncoding } from '../client/xmlEncoding';

suite('XML Encoding Detection', function () {

  test('detects UTF-8 encoding', function () {
    assert.strictEqual(parseXmlEncoding('<?xml version="1.0" encoding="UTF-8"?>'), 'utf-8');
  });

  test('detects ISO-8859-1 encoding', function () {
    assert.strictEqual(parseXmlEncoding('<?xml version="1.0" encoding="ISO-8859-1"?>'), 'iso-8859-1');
  });

  test('detects encoding with single quotes', function () {
    assert.strictEqual(parseXmlEncoding("<?xml version='1.0' encoding='UTF-8'?>"), 'utf-8');
  });

  test('detects encoding with spaces around =', function () {
    assert.strictEqual(parseXmlEncoding('<?xml version="1.0" encoding = "UTF-8"?>'), 'utf-8');
  });

  test('detects encoding with tabs around =', function () {
    assert.strictEqual(parseXmlEncoding('<?xml version="1.0" encoding\t=\t"UTF-8"?>'), 'utf-8');
  });

  test('returns undefined for no encoding attribute', function () {
    assert.strictEqual(parseXmlEncoding('<?xml version="1.0"?>'), undefined);
  });

  test('returns undefined for non-XML content', function () {
    assert.strictEqual(parseXmlEncoding('<root>content</root>'), undefined);
  });

  test('returns undefined for empty string', function () {
    assert.strictEqual(parseXmlEncoding(''), undefined);
  });

  test('returns undefined for short string', function () {
    assert.strictEqual(parseXmlEncoding('<?xml'), undefined);
  });

  test('returns undefined when prolog is not closed', function () {
    assert.strictEqual(parseXmlEncoding('<?xml version="1.0" encoding="UTF-8"'), undefined);
  });

  test('detects Windows-1252 encoding', function () {
    assert.strictEqual(parseXmlEncoding('<?xml version="1.0" encoding="Windows-1252"?>'), 'windows-1252');
  });

  test('detects Shift_JIS encoding', function () {
    assert.strictEqual(parseXmlEncoding('<?xml version="1.0" encoding="Shift_JIS"?>'), 'shift_jis');
  });

  test('handles encoding as first attribute', function () {
    assert.strictEqual(parseXmlEncoding('<?xml encoding="UTF-8" version="1.0"?>'), 'utf-8');
  });

  test('normalizes encoding to lowercase', function () {
    assert.strictEqual(parseXmlEncoding('<?xml version="1.0" encoding="UTF-8"?>'), 'utf-8');
    assert.strictEqual(parseXmlEncoding('<?xml version="1.0" encoding="Utf-8"?>'), 'utf-8');
    assert.strictEqual(parseXmlEncoding('<?xml version="1.0" encoding="utf-8"?>'), 'utf-8');
  });

  test('ignores encoding outside of prolog', function () {
    assert.strictEqual(parseXmlEncoding('<?xml version="1.0"?> encoding="UTF-8"'), undefined);
  });

  test('handles prolog with standalone attribute', function () {
    assert.strictEqual(parseXmlEncoding('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'), 'utf-8');
  });
});

suite('XML Encoding Reopen Decision', function () {

  test('reopens when the declared encoding differs from the current one', function () {
    assert.strictEqual(getEncodingToReopenWith('iso-8859-1', 'utf8'), 'iso88591');
    assert.strictEqual(getEncodingToReopenWith('utf-8', 'windows1252'), 'utf8');
  });

  test('does not reopen when the encoding already matches', function () {
    assert.strictEqual(getEncodingToReopenWith('utf-8', 'utf8'), undefined);
    assert.strictEqual(getEncodingToReopenWith('iso-8859-1', 'iso88591'), undefined);
  });

  test('does not reopen for an unknown declared encoding', function () {
    assert.strictEqual(getEncodingToReopenWith('x-unknown', 'utf8'), undefined);
  });

  test('keeps the BOM of a UTF-8 file that declares UTF-8', function () {
    assert.strictEqual(getEncodingToReopenWith('utf-8', 'utf8bom'), undefined);
  });

  test('keeps the BOM of a UTF-8 file that declares US-ASCII', function () {
    assert.strictEqual(getEncodingToReopenWith('us-ascii', 'utf8bom'), undefined);
  });

  test('keeps the byte order of a file that declares UTF-16', function () {
    assert.strictEqual(getEncodingToReopenWith('utf-16', 'utf16be'), undefined);
    assert.strictEqual(getEncodingToReopenWith('utf-16', 'utf16le'), undefined);
  });

  test('reopens a UTF-16 file whose encoding was guessed', function () {
    assert.strictEqual(getEncodingToReopenWith('utf-16', 'utf8'), 'utf16le');
    assert.strictEqual(getEncodingToReopenWith('utf-16be', 'utf8'), 'utf16be');
  });

  test('does not reopen a UTF-16 BOM file that declares the other byte order', function () {
    assert.strictEqual(getEncodingToReopenWith('utf-16be', 'utf16le'), undefined);
    assert.strictEqual(getEncodingToReopenWith('utf-16le', 'utf16be'), undefined);
  });

  test('does not reopen a BOM-confirmed encoding even if the prolog declares another one', function () {
    assert.strictEqual(getEncodingToReopenWith('iso-8859-1', 'utf8bom'), undefined);
  });
});
