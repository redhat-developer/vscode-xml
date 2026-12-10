# Change Log

## [0.31.0](https://github.com/redhat-developer/vscode-xml/milestone/46?closed=1) (December 10, 2026)

### Enhancements

 * Support more references in XSD files. See [lemminx#1945](https://github.com/eclipse-lemminx/lemminx/pull/1945).

### Bug Fixes

 * Fix completion not working correctly after VS Code workspace startup. See [lemminx#1951](https://github.com/eclipse-lemminx/lemminx/issues/1951).
 * Fix linked editing range for self-closing tags. See [lemminx#1949](https://github.com/eclipse-lemminx/lemminx/pull/1949).
 * Include the XSLT schemas in the native image. See [lemminx#1946](https://github.com/eclipse-lemminx/lemminx/pull/1946).
 * Fix message formatter loop on wildcard lists. See [lemminx#1944](https://github.com/eclipse-lemminx/lemminx/pull/1944).
 * Improve handling of `-javaagent:` in `vmargs`. See [#1211](https://github.com/redhat-developer/vscode-xml/pull/1211).

### Build

 * Automate post-release version bump. See [#1202](https://github.com/redhat-developer/vscode-xml/issues/1202).

## [0.30.0](https://github.com/redhat-developer/vscode-xml/milestone/45?closed=1) (November 30, 2026)

### Enhancements

 * Resolve environment variables in catalog URI. See [#1198](https://github.com/redhat-developer/vscode-xml/issues/1198).
 * Add workspace bloom index for cross-file grammar reference tracking. See [#1194](https://github.com/redhat-developer/vscode-xml/pull/1194).
 * Add RNC language service with completion, hover, definition, and folding support. See [#1189](https://github.com/redhat-developer/vscode-xml/pull/1189).
 * Change xml.validation.* settings scope from window to resource. See [#1188](https://github.com/redhat-developer/vscode-xml/pull/1188).
 * Add an inlay hint that displays the default values for unset attributes, based on the content of the grammar. See [#1187](https://github.com/redhat-developer/vscode-xml/pull/1187).
 * Support binding a document to a grammar via XML catalog in the existing "Bind to Grammar" CodeLens wizard. See [#1185](https://github.com/redhat-developer/vscode-xml/pull/1185).
 * Add Generate Grammar from XML command with multi-step wizard. See [#1181](https://github.com/redhat-developer/vscode-xml/pull/1181).
 * Move variable substitution for file associations from client-side to server side. See [#1179](https://github.com/redhat-developer/vscode-xml/pull/1179).
 * Support scoped workspace/configuration with scopeUri for per-document-settings. See [#1178](https://github.com/redhat-developer/vscode-xml/pull/1178).
 * Add DocumentMatcher and `xml.format.profiles` for per-document settings. See [#1177](https://github.com/redhat-developer/vscode-xml/pull/1177).
 * Add new splitAttributes values to package.json and Formatting docs. See [#1176](https://github.com/redhat-developer/vscode-xml/pull/1176).
 * Add `xml.format.mixedContent` and `xml.format.blockElements` settings to specify which elements should and shouldn't be put on their own line by the formatter. See [#1175](https://github.com/redhat-developer/vscode-xml/pull/1175).
 * Add auto-insertion support for quotes and tag closing. See [#1170](https://github.com/redhat-developer/vscode-xml/pull/1170).
 * Add command and context menu item to surround a selection with "ignore formatting" comments (`<!-- @formatter:off/on -->`). See [#1169](https://github.com/redhat-developer/vscode-xml/pull/1169).
 * Fix/xml encoding detection encoding. See [#1166](https://github.com/redhat-developer/vscode-xml/pull/1166).
 * xml.fileAssociations and xml.catalogs do not support per-folder override in multi-root workspaces. See [#1156](https://github.com/redhat-developer/vscode-xml/issues/1156).
 * changes to support inline completion. See [#1151](https://github.com/redhat-developer/vscode-xml/pull/1151).
 * Allow settings to be overriden on a per-language basis. See [#967](https://github.com/redhat-developer/vscode-xml/issues/967).
 * Feature request: Support resource scoped settings. See [#722](https://github.com/redhat-developer/vscode-xml/issues/722).
 * Auto-create quotes after inserting the `=` sign after an attribute. See [#669](https://github.com/redhat-developer/vscode-xml/issues/669).
 * Add wizard to generate XML from grammar (XSD, DTD, RelaxNG, RNC). See [#598](https://github.com/redhat-developer/vscode-xml/issues/598).
 * Support `~` in `xml.extension.jars`. See [#383](https://github.com/redhat-developer/vscode-xml/issues/383).
 * Add semantic tokens support, along with documentation and a setting to toggle the support. See [#1184](https://github.com/redhat-developer/vscode-xml/pull/1184).
 * Add support for generating sample XML from an XSD schema. See [#907](https://github.com/redhat-developer/vscode-xml/issues/907).
 * Bind schema / grammar should provide the capability to associate the XML with an entry of XML catalog. See [#838](https://github.com/redhat-developer/vscode-xml/issues/838).
 * Add new `splitAttributes` formatting setting values & behaviour to match VS Code HTML `wrapAttributes` setting values & behaviour. See [#631](https://github.com/redhat-developer/vscode-xml/issues/631), [#273](https://github.com/redhat-developer/vscode-xml/issues/273).
 * Add comprehensive RNG grammar error ranges and code actions. See [lemminx#1910](https://github.com/eclipse-lemminx/lemminx/pull/1910).
 * Add proper error ranges and quick fixes for some previously unhandled XSD error codes from Xerces. See [lemminx#1908](https://github.com/eclipse-lemminx/lemminx/pull/1908).
 * Add proper error ranges and quick fixes for some previously unhandled DTD error codes from Xerces. See [lemminx#1906](https://github.com/eclipse-lemminx/lemminx/pull/1906).
 * Add proper error ranges and quick fixes for some previously unhandled XML syntax error codes from Xerces. See [lemminx#1903](https://github.com/eclipse-lemminx/lemminx/pull/1903).
 * Add codeLens refresh on enabled setting change. See [lemminx#1895](https://github.com/eclipse-lemminx/lemminx/pull/1895).
 * Add type definition support for DTD (internal and external). See [lemminx#1889](https://github.com/eclipse-lemminx/lemminx/pull/1889).
 * Add many more quick fixes for DTD, XSD, and RelaxNG errors. See [lemminx#1888](https://github.com/eclipse-lemminx/lemminx/pull/1888).
 * Add SnippetTextEdit support (i.e. snippet-style cursor positioning and drop down menus) to quick fixes that set an attribute. See [lemminx#1887](https://github.com/eclipse-lemminx/lemminx/pull/1887).
 * In "insert required elements", don't add anything when `xsd:choice` is specified by the grammar, and support snippet-style tab positioning. See [lemminx#1886](https://github.com/eclipse-lemminx/lemminx/pull/1886).
 * Add xsi:type attribute value completion with derived types. See [lemminx#1832](https://github.com/eclipse-lemminx/lemminx/pull/1832).
 * Add support for `textDocument/inlineCompletion`. See [lemminx#1780](https://github.com/eclipse-lemminx/lemminx/issues/1780).
 * Auto-open self-closing tags (e.g. `<element />`) when the `/` is removed. See [lemminx#1505](https://github.com/eclipse-lemminx/lemminx/issues/1505).
 * Quick fix to generate RelaxNG RNC file based on an XML file. See [lemminx#1406](https://github.com/eclipse-lemminx/lemminx/issues/1406), [lemminx#842](https://github.com/eclipse-lemminx/lemminx/issues/842).
 * Add file path completion to `href` in `<?xml-model...?>` PI. See [lemminx#1307](https://github.com/eclipse-lemminx/lemminx/issues/1307).
 * Quick fix to add missing required attributes when validating against an RelaxNG grammar. See [#1419](https://github.com/eclipse-lemminx/lemminx/issues/1419).

### Performance

 * Reduce DOM memory by ~70 MB with first-child/next-sibling linked list. See [lemminx#1805](https://github.com/eclipse-lemminx/lemminx/pull/1805).
 * Reduce DOM memory by 64 MB via tag interning and attribute node move. See [lemminx#1803](https://github.com/eclipse-lemminx/lemminx/pull/1803).
 * Add CharSequence API to avoid String allocation on document updates. See [lemminx#1802](https://github.com/eclipse-lemminx/lemminx/pull/1802).
 * Fix DOM not freed from memory when closing documents. See [lemminx#1804](https://github.com/eclipse-lemminx/lemminx/pull/1804).
 * Fix content duplication when range formatting large XML files. See [lemminx#1791](https://github.com/eclipse-lemminx/lemminx/issues/1791).

### Bug Fixes

 * Fix dead MavenCompletionParticipant links in extension docs. See [#1193](https://github.com/redhat-developer/vscode-xml/pull/1193).
 * Upgrade to latest language client to fix errors in logs. See [#1167](https://github.com/redhat-developer/vscode-xml/issues/1167).
 * XML formatter produces inconsistent line wrapping and indentation. See [#1131](https://github.com/redhat-developer/vscode-xml/issues/1131).
 * Fix hover documentation for elements declared inside `xs:group`. See [#1129](https://github.com/redhat-developer/vscode-xml/issues/1129).
 * Fix RelaxNG completion not respecting choice tag for attributes. See [#1107](https://github.com/redhat-developer/vscode-xml/issues/1107), [#1022](https://github.com/redhat-developer/vscode-xml/issues/1022).
 * RNG documentation string encoding problem. See [#1097](https://github.com/redhat-developer/vscode-xml/issues/1097).
 * Fix MissingResourceException for RelaxNG regex pattern validation. See [#1095](https://github.com/redhat-developer/vscode-xml/issues/1095).
 * `/` triggers `End with '</Tag>'`, resulting in erroneous markup. See [#1088](https://github.com/redhat-developer/vscode-xml/issues/1088).
 * Fix attribute completion for cross-namespace XSD extensions. See [#1079](https://github.com/redhat-developer/vscode-xml/issues/1079).
 * Strings with multiple whitespaces are formatted with single one. See [#1026](https://github.com/redhat-developer/vscode-xml/issues/1026).
 * Fix formatter zigzag effect for text-only elements exceeding maxLineWidth. See [#1010](https://github.com/redhat-developer/vscode-xml/issues/1010).
 * Autocomplete ignoring imported xsd namespace prefix on xsd files. See [#1000](https://github.com/redhat-developer/vscode-xml/issues/1000).
 * `Insert only required elements` adds optional elements. See [#993](https://github.com/redhat-developer/vscode-xml/issues/993).
 * Code completion does not work for derived type specified using xsi:type attribute. See [#920](https://github.com/redhat-developer/vscode-xml/issues/920).
 * Respect XML document encoding. See [#759](https://github.com/redhat-developer/vscode-xml/issues/759).
 * Large XML Files crash language server. See [#696](https://github.com/redhat-developer/vscode-xml/issues/696).
 * Schema binding by file association with variable works only for active file. See [#629](https://github.com/redhat-developer/vscode-xml/issues/629).
 * Fix RelaxNG completion for elements with ChoiceNameClass names. See [#1119](https://github.com/redhat-developer/vscode-xml/issues/1119).
 * xml.fileAssociations glob pattern miss. See [#932](https://github.com/redhat-developer/vscode-xml/issues/932).
 * Fix xsi:type content model resolution for schemas with targetNamespace. See [#1126](https://github.com/redhat-developer/vscode-xml/issues/1126).
 * Fix auto tag closing in the binary build. See [lemminx#1937](https://github.com/eclipse-lemminx/lemminx/issues/1937).
 * Never reuse a model parsed from an older document content. See [lemminx#1931](https://github.com/eclipse-lemminx/lemminx/pull/1931).
 * Schema based validation doesn't respect `"xml.validation.schema.enabled": "never"` when referenced through xml-model. See [lemminx#1912](https://github.com/eclipse-lemminx/lemminx/issues/1912).
 * Use XMLValidationFilter to hide Bind grammar CodeLens for filtered files. See [lemminx#1899](https://github.com/eclipse-lemminx/lemminx/pull/1899).
 * Fix missing NoGrammar quick fixes with scoped settings. See [lemminx#1883](https://github.com/eclipse-lemminx/lemminx/pull/1883).
 * Fix NullPointerException in color presentation for text nodes. See [lemminx#1882](https://github.com/eclipse-lemminx/lemminx/pull/1882).
 * Fix unchecked CompletionException escaping on failed resource download. See [lemminx#1874](https://github.com/eclipse-lemminx/lemminx/pull/1874).
 * Fix mixed content maxLineWidth element wrapping. See [lemminx#1865](https://github.com/eclipse-lemminx/lemminx/pull/1865).
 * Add more reflection config to support latest version of LSP. See [lemminx#1863](https://github.com/eclipse-lemminx/lemminx/pull/1863).
 * Fix completion item resolve without URI. See [lemminx#1861](https://github.com/eclipse-lemminx/lemminx/pull/1861).
 * Fix XML encoding detection for schema documentation hover. See [lemminx#1846](https://github.com/eclipse-lemminx/lemminx/pull/1846).
 * Add SelectedCompletionInfo to native-image reflect-config. See [lemminx#1841](https://github.com/eclipse-lemminx/lemminx/pull/1841).
 * Fix `MissingChildElementCodeActionTest.with_codeAction_resolver_support_choice_pretext`. See [lemminx#1799](https://github.com/eclipse-lemminx/lemminx/issues/1799).
 * Fix `codeAction/resolve` returning `null` for already-resolved code actions. See [lemminx#1796](https://github.com/eclipse-lemminx/lemminx/issues/1796).
 * Fix xml scanner to handle angle brackets in PI content. See [lemminx#1794](https://github.com/eclipse-lemminx/lemminx/pull/1794).
 * Register InlineCompletion LSP4J classes for native image reflection. See [#1792](https://github.com/eclipse-lemminx/lemminx/issues/1792).
 * Hover documentation not resolved for child elements of xsi:type-derived complex types across namespaces. See [lemminx#1787](https://github.com/eclipse-lemminx/lemminx/issues/1787).
 * Fix completions ignoring `maxOccurs` restriction. See [lemminx#1747](https://github.com/eclipse-lemminx/lemminx/issues/1747).
 * Documentation for RelaxNG child elements colliding. See [lemminx#1745](https://github.com/eclipse-lemminx/lemminx/issues/1745).
 * Fix `ArrayIndexOutOfBoundsException` in DTD entity name resolution. See [lemminx#1651](https://github.com/eclipse-lemminx/lemminx/issues/1651).
 * Fix single glob wildcard patterns in `fileAssociations`. See [lemminx#1643](https://github.com/eclipse-lemminx/lemminx/issues/1643).
 * Add self-close code action for unclosed elements. See [lemminx#1544](https://github.com/eclipse-lemminx/lemminx/issues/1544).
 * Fix error range for "Cannot bind prefix `xml` to namespace". See [lemminx#1335](https://github.com/eclipse-lemminx/lemminx/issues/1335).
 * Fix error range for `xsd(src-ct.2.1)`. See [lemminx#1269](https://github.com/eclipse-lemminx/lemminx/issues/1269).
 * Handle Xerces NPE for empty element name in XSD validation. See [lemminx#437](https://github.com/eclipse-lemminx/lemminx/issues/437).
 * Fix AutoClosing tags for nested elements with the same name. See [lemminx#357](https://github.com/eclipse-lemminx/lemminx/issues/357).

### Build

 * Publish to extension registries with trusted publishing. See [#1190](https://github.com/redhat-developer/vscode-xml/pull/1190).
 * Upgrade to TypeScript 6 and latest language client. See [#1168](https://github.com/redhat-developer/vscode-xml/pull/1168).

## [0.29.3](https://github.com/redhat-developer/vscode-xml/milestone/44?closed=1) (June 8, 2026)

### Bug Fixes
 * Handle referencing schemas through UNC paths. See [lemminx#1782](https://github.com/eclipse-lemminx/lemminx/pull/1782).

## [0.29.2](https://github.com/redhat-developer/vscode-xml/milestone/43) (April 23, 2026)

### Bug Fixes
 * When running on Linux, the extension doesn't trust the binary. See [#1145](https://github.com/redhat-developer/vscode-xml/issues/1145).

### Build
 * Run smoke tests for the binary builds on all platforms. See [#1115](https://github.com/redhat-developer/vscode-xml/pull/1115).

## [0.29.1](https://github.com/redhat-developer/vscode-xml/milestone/42) (April 21, 2026)

### Enhancements
 * XML Minify support. See [#1139](https://github.com/redhat-developer/vscode-xml/issues/pull/1139).
 * Support XPath predicates with wildcards. See [lemminx#1762](https://github.com/eclipse-lemminx/lemminx/pull/1762).

### Bug Fixes
 * Error: Illegal argument: range. See [#1110](https://github.com/redhat-developer/vscode-xml/issues/1110).
 * Incorrectly formatting inside `<style>` tags. See [#1104](https://github.com/redhat-developer/vscode-xml/issues/1104).
 * Do not create document links with zero length range. See [lemminx##1761](https://github.com/eclipse-lemminx/lemminx/pull/1761).
 * Check for dynamic registration in textDocument/typeDefinition and workspace/executeCommand. See [lemminx#1748](https://github.com/eclipse-lemminx/lemminx/pull/1748).
 * Do not format text content of `<style>` and `<script>`. See [lemminx#1755](https://github.com/eclipse-lemminx/lemminx/pull/1755).

### Performance
 * Improve formatting memory. See [lemminx#1768](https://github.com/eclipse-lemminx/lemminx/pull/1768).
 * DOM Memory improvement. See [lemminx#1770](https://github.com/eclipse-lemminx/lemminx/pull/1770)

### Build
 * Use npx. See [#1125](https://github.com/redhat-developer/vscode-xml/pull/1125).
 * linux-aarch64 build. See [#1112](https://github.com/redhat-developer/vscode-xml/pull/1112).

### Other
 * Use `ProcessHandle` instead of shell script to check for parent process. See [lemminx#1753](https://github.com/eclipse-lemminx/lemminx/pull/1753).
 * docs: complete system properties. See [#1102](https://github.com/redhat-developer/vscode-xml/pull/1102).

## [0.29.0](https://github.com/redhat-developer/vscode-xml/milestone/41) (May 8, 2025)

### Enhancements

 * Show hex colours with colour picker when `#` is missing. See [#1073](https://github.com/redhat-developer/vscode-xml/issues/1073).

### Build

 * Add smoke tests for the binary server. See [#1075](https://github.com/redhat-developer/vscode-xml/issues/1075).
 * Drop support for Alpine Linux-specific version. See [#1083](https://github.com/redhat-developer/vscode-xml/pull/1083)

## [0.28.1](https://github.com/redhat-developer/vscode-xml/milestone/40?closed=1) (April 9, 2025)

### Bug Fixes

 * Prevent validation errors from appearing in `.git` files. See [#1063](https://github.com/redhat-developer/vscode-xml/issues/1063).
 * Fix autoindent. See [#1051](https://github.com/redhat-developer/vscode-xml/issues/1051).
 * Fix "format selection" changing self-closing tags that are out of range. See [#1059](https://github.com/redhat-developer/vscode-xml/issues/1059).

## [0.28.0](https://github.com/redhat-developer/vscode-xml/milestone/39?closed=1) (March 5, 2025)

### Breaking Changes
 * Update to Java 11. See [eclipse-lemminx/lemminx#1721](https://github.com/eclipse-lemminx/lemminx/pull/1721)
   * _Rationale_: Several of lemminx's dependencies now require Java 11, so we were unable to update to the latest versions until we adopted Java 11.

### Bug Fixes

 * Use GraalVM CPU architecture compatibility mode in order to support older CPUs. See [#1055](https://github.com/redhat-developer/vscode-xml/issues/1055).
 * File associations should have unique `pattern`, not unique `systemId` (schema). See [#1053](https://github.com/redhat-developer/vscode-xml/issues/1053).
 * Alert the user when the extension falls back to the binary when the supplied Java version is < 11. See [#1049](https://github.com/redhat-developer/vscode-xml/issues/1049).
 * Fix extension crash when proxy settings address doesn't begin with `http://` or `https://`. See [#1046](https://github.com/redhat-developer/vscode-xml/pull/1046).
 * Handle attribute with text equal to single quote (i.e. "). See [eclipse-lemminx/lemminx#1726](https://github.com/eclipse-lemminx/lemminx/pull/1726).

## [0.27.2](https://github.com/redhat-developer/vscode-xml/milestone/38?closed=1) (November 25, 2024)

### Bug Fixes

 * Fix support for working with XML files on shared folders. See [#1033](https://github.com/redhat-developer/vscode-xml/issues/1033).
 * Fix interaction between `<xi:include>` and `<?xml-model>` PI. See [#1021](https://github.com/redhat-developer/vscode-xml/issues/1021).
 * Support `xsi:type` overrides when resolving content model. See [eclipse-lemminx/lemminx#1647](https://github.com/eclipse-lemminx/lemminx/pull/1647).

### Build

 * Fix binary build for Alpine linux. See [#1015](https://github.com/redhat-developer/vscode-xml/issues/1015).
 * Switch from GraalVM to GraalVM Community for native image build. See [#1035](https://github.com/redhat-developer/vscode-xml/pull/1035).
 * Fix builds on MacOS ARM64 with Java 8 (Temurin). See [#1646](https://github.com/eclipse-lemminx/lemminx/pull/1646).

## [0.27.1](https://github.com/redhat-developer/vscode-xml/milestone/37?closed=1) (May 31, 2024)

### Build
 * Use the appropriate Github Actions runner for MacOS Intel architecture. See [#1001](https://github.com/redhat-developer/vscode-xml/issues/1001).
 * Use the correct extension version in download URL for binary server. See [#999](https://github.com/redhat-developer/vscode-xml/pull/999).

## [0.27.0](https://github.com/redhat-developer/vscode-xml/milestone/36?closed=1) (May 27, 2024)

### Enhancements

 * Setting to specify which attributes should be treated as filepaths for the purpose of editor features. See [#945](https://github.com/redhat-developer/vscode-xml/issues/945).
 * Align XML attributes when formatting. See [#272](https://github.com/redhat-developer/vscode-xml/issues/272).
 * Provide a Progress support API for LemMinX extension. See [eclipse/lemminx#1562](https://github.com/eclipse/lemminx/issues/1562).
 * Reduce size of completion items by implementing `itemDefaults` for `CompletionList`. See [eclipse/lemminx#1561](https://github.com/eclipse/lemminx/issues/1561).

### Bug Fixes

 * `OpenQuoteExpected` error for `ATTLIST` breaks DTD validation. See [#943](https://github.com/redhat-developer/vscode-xml/issues/943).
 * Error range for `src-annotation`. See [eclipse/lemminx#1276](https://github.com/eclipse/lemminx/issues/1276).
 * XML support crashes when workspace folders are empty. See [#940](https://github.com/redhat-developer/vscode-xml/issues/940).
 * "Surround" Commands are not shown in the Command Palette. See [#923](https://github.com/redhat-developer/vscode-xml/issues/923).
 * `XInclude` cannot be activated with binary mode. See [#922](https://github.com/redhat-developer/vscode-xml/issues/922).
 * Error when booting extension on Mac Silicon. See [#974](https://github.com/redhat-developer/vscode-xml/issues/974).
 * Update @redhat-developer/vscode-redhat-telemetry to 0.8.0. See [#995](https://github.com/redhat-developer/vscode-xml/pull/995).
 * Clarify source of indentation in documentation. See [#902](https://github.com/redhat-developer/vscode-xml/issues/902).

### Build

 * Update GH Actions release workflow, and automate pre-releases. See [#933](https://github.com/redhat-developer/vscode-xml/pull/933).
 * Add support for LemMinX binary natively on MacOS aarch64. See [#898](https://github.com/redhat-developer/vscode-xml/issues/898).
 * Add support for Alpine Linux. See [#986](https://github.com/redhat-developer/vscode-xml/issues/986).
 * Update to Node 18. See [#928](https://github.com/redhat-developer/vscode-xml/issues/928).

## [0.26.1](https://github.com/redhat-developer/vscode-xml/milestone/35?closed=1) (July 12, 2023)

### Bug Fixes

 * Ensure binary mode supports Linux distributions using an older version of glibc. See [#916](https://github.com/redhat-developer/vscode-xml/issues/916).

## [0.26.0](https://github.com/redhat-developer/vscode-xml/milestone/34?closed=1) (July 10, 2023)

### Bug Fixes

 * `xml.foldings.includeClosingTagInFold` has no effect in binary mode. See [#1523](https://github.com/eclipse/lemminx/issues/1523).
 * Fix regression in "Auto indent" setting of XML/XSD files. See [#899](https://github.com/redhat-developer/vscode-xml/issues/899).

## [0.25.0](https://github.com/redhat-developer/vscode-xml/milestone/33?closed=1) (April 19, 2023)

### Bug Fixes

 * Multiple `xml(DownloadProblem)` errors when referencing missing schema in file association. See [#878](https://github.com/redhat-developer/vscode-xml/issues/878).
 * Do not attempt to validate files that use the `git://` protocol. See [#861](https://github.com/redhat-developer/vscode-xml/issues/861).
 * XML attribute associated to wrong type from XSD.. See [#524](https://github.com/redhat-developer/vscode-xml/issues/524).
 * Don't include `.github` and `.gitignore` in the packaged extension. See [#891](https://github.com/redhat-developer/vscode-xml/issues/891).
 * Update required VS Code version to `^1.67.0`. See [#872](https://github.com/redhat-developer/vscode-xml/issues/872).
 * Comments throws off the `cvc-complex-type.2.3` diagnostic range. See [eclipse/lemminx#1495](https://github.com/eclipse/lemminx/issues/1495).
 * RNG attribute completion doesn't generate the proper prefix if the namespace is not declared. See [eclipse/lemminx#1489](https://github.com/eclipse/lemminx/issues/1489).
 * Partial formatting yields wrong indentation depth. See [eclipse/lemminx#1485](https://github.com/eclipse/lemminx/issues/1485).
 * `NullPointerException` in `documentColor`. See [eclipse/lemminx#1473](https://github.com/eclipse/lemminx/issues/1473).
 * Adjust error range for RelaxNG "not allowed yet" when there is `choice`. See [eclipse/lemminx#1459](https://github.com/eclipse/lemminx/issues/1459).

### Other

 * Report aggregated telemetry on which grammar files and grammar binding strategies are used. See [#885](https://github.com/redhat-developer/vscode-xml/pull/885).

## [0.24.0](https://github.com/redhat-developer/vscode-xml/milestone/32?closed=1) (January 31, 2023)

### Enhancements

 * Completion, definition, references, diagnostics, highlight, code lens, rename, linked editing support for XML references. See [#855](https://github.com/redhat-developer/vscode-xml/pull/855).
 * Code action to add missing required elements with RelaxNG. See [lemminx#1418](https://github.com/eclipse/lemminx/issues/1418).
 * Improve the RelaxNG schema validation. See [lemminx#1425](https://github.com/eclipse/lemminx/pull/1425).
 * Code action to generate RelaxNG RNG file. See [lemminx#1405](https://github.com/eclipse/lemminx/issues/1405).
 * Support indentation for XML contributed languages. See [#862](https://github.com/redhat-developer/vscode-xml/pull/862).
 * Visually represent colors in XML documents where possible. See [#853](https://github.com/redhat-developer/vscode-xml/pull/853).

### Bug Fixes

 * "Insert element" code actions don't add close tags when auto close tag is disabled. See [lemminx#1458](https://github.com/eclipse/lemminx/issues/1458).
 * Improve "Insert only required expected elements" by taking care of choice. See [lemminx#1448](https://github.com/eclipse/lemminx/issues/1448).
 * Linked editing breaks start tag when closing tag manually. See [lemminx#1456](https://github.com/eclipse/lemminx/issues/1456).
 * Ignore linked editing range when there are no referenced node to update. See [lemminx#1453](https://github.com/eclipse/lemminx/pull/1453).
 * Formatting selection fails with root element with mixed content. See [lemminx#1414](https://github.com/eclipse/lemminx/issues/1414).
 * `SAXParseException` in the language server trace when editing an `.rng` file. See [lemminx#1441](https://github.com/eclipse/lemminx/issues/1441).
 * Ensure attributes on the first line are wrapped correctly. See [lemminx#1439](https://github.com/eclipse/lemminx/issues/1439).
 * Fix comment formatting with `xml.format.maxLineWidth`. See [#851](https://github.com/redhat-developer/vscode-xml/issues/851).
 * Permit binding to a schema from an empty document. See [#819](https://github.com/redhat-developer/vscode-xml/issues/819).
 * RelaxNG validation with `XInclude` / File association report `DOCTYPE` error. See [#845](https://github.com/redhat-developer/vscode-xml/issues/845).
 * DocumentLink support for `xi:include/@href`. See [lemminx#1401](https://github.com/eclipse/lemminx/issues/1401).
 * Binary server doesn't show "element missing child" warning in broken RelaxNG. See [lemminx#1460](https://github.com/eclipse/lemminx/issues/1460).
 * Refactor "Register catalog" code lens to be in catalog package. See [lemminx#1417](https://github.com/eclipse/lemminx/pull/1417).

### Build

 * Move to `vscode-languageclient` 8.0.1. See [#711](https://github.com/redhat-developer/vscode-xml/issues/711).
 * Publish a generic vsix for all other platforms. See [#865](https://github.com/redhat-developer/vscode-xml/issues/865).
 * React to `vsce` renaming to `@vscode/vsce`. See [#857](https://github.com/redhat-developer/vscode-xml/pull/857), [#858](https://github.com/redhat-developer/vscode-xml/pull/858).
 * Use commit SHA-1 for pinning untrusted GitHub actions to a version. See [#864](https://github.com/redhat-developer/vscode-xml/pull/864).

### Documentation

 * Fix `lint.yaml` build status badge. See [#852](https://github.com/redhat-developer/vscode-xml/pull/852).

## [0.23.0](https://github.com/redhat-developer/vscode-xml/milestone/31?closed=1) (December 15, 2022)

### Enhancements

 * Codelens, completion, definition, documentLink, highlighting, references, rename support in RelaxNG file. See [#834](https://github.com/redhat-developer/vscode-xml/pull/834).
 * Provide ability to contribute to vscode-xml with a custom language. See [#589](https://github.com/redhat-developer/vscode-xml/issues/589).
 * Fill remote URL with "Bind to grammar / schema". See [#808](https://github.com/redhat-developer/vscode-xml/issues/808).
 * Surround selection with XML element. See [#794](https://github.com/redhat-developer/vscode-xml/issues/794).
 * Enable the experimental formatter by default and add `xml.format.legacy` setting to retain previous formatter. See [#823](https://github.com/redhat-developer/vscode-xml/pull/823).
 * Add validation support for `XInclude`. See [#175](https://github.com/redhat-developer/vscode-xml/issues/175).
 * Support max line length setting. See [#350](https://github.com/redhat-developer/vscode-xml/issues/350).
 * Add codelens and command to register/unregister catalog. See [#572](https://github.com/redhat-developer/vscode-xml/issues/572).
 * Set lemminx logfile fallback to global storage. See [#814](https://github.com/redhat-developer/vscode-xml/pull/814).
 * Combine `startup` & `server.initialized` telemetry events. See [#818](https://github.com/redhat-developer/vscode-xml/issues/818).
 * Provide the capability to bind RelaxNG schema. See [#807](https://github.com/redhat-developer/vscode-xml/pull/807).
 * Support `files.trimTrailingWhitespace` setting with experimental formatter. See [#800](https://github.com/redhat-developer/vscode-xml/pull/800).
 * Remove `xml.format.preserveEmptyContent` setting for experimental formatter. See [lemminx#1346](https://github.com/eclipse/lemminx/issues/1346).
 * Improve text content formatting for experimental formatter. See [lemminx#1331](https://github.com/eclipse/lemminx/issues/1331).

### Performance

 * Improve formatting performance with `xml.format.grammarAwareFormatting` setting. See [lemminx#1368](https://github.com/eclipse/lemminx/issues/1368).

### Bug Fixes

 * RelaxNG schema validation not working when DOCTYPE declaration missing with file association. See [#831](https://github.com/redhat-developer/vscode-xml/issues/831).
 * XSD based Autocompletion for substitutionGroup. See [#825](https://github.com/redhat-developer/vscode-xml/issues/825).
 * Applying XML completion generates invalid XML content. See [#815](https://github.com/redhat-developer/vscode-xml/pull/815).
 * Add MEI, TEI, SVG as keywords. See [#811](https://github.com/redhat-developer/vscode-xml/pull/811).
 * Add support for SVG files. See [#805](https://github.com/redhat-developer/vscode-xml/issues/805).
 * Referenced RelaxNG schema not found via XML catalog when using `xml-model`. See [#804](https://github.com/redhat-developer/vscode-xml/issues/804).
 * Generate and bind schema doesn't work with experimental formatter. See [#802](https://github.com/redhat-developer/vscode-xml/issues/802).
 * Fix unexpected behavior of `xml.format.preservedNewlines` with experimental formatter. See [#797](https://github.com/redhat-developer/vscode-xml/issues/797).
 * Format CDATA sections without adding new lines. See [#585](https://github.com/redhat-developer/vscode-xml/issues/585).
 * Generate grammar fails on first attempt with experimental formatter. See [lemminx#1382](https://github.com/eclipse/lemminx/issues/1382).
 * Add tests for `xml.format.grammarAwareFormatting` setting and restore mixed content behavior. See [lemminx#1364](https://github.com/eclipse/lemminx/pull/1364).
 * Prevent exception in `DomElementFormatter.formatEndTagElement()`. See [lemminx#1361](https://github.com/eclipse/lemminx/issues/1361).
 * NPE in CodeLens with empty XML file. See [lemminx#1396](https://github.com/eclipse/lemminx/issues/1396).
 * Autoclose tag generates an unexpected `>`. See [lemminx#1221](https://github.com/eclipse/lemminx/issues/1221).

### Build

 * Update vscode-redhat-telemetry to 0.5.2. See [#812](https://github.com/redhat-developer/vscode-xml/pull/812).
 * Fix issues reported by npm-audit. See [#775](https://github.com/redhat-developer/vscode-xml/pull/775), [#799](https://github.com/redhat-developer/vscode-xml/pull/799), and [#828](https://github.com/redhat-developer/vscode-xml/pull/828).

### Other

 * Add link to blog for 0.22.0 release. See [#826](https://github.com/redhat-developer/vscode-xml/pull/826).
 * Update `xml.format.joinContentLines` settings documentation. See [#817](https://github.com/redhat-developer/vscode-xml/pull/817).

## [0.22.0](https://github.com/redhat-developer/vscode-xml/milestone/30?closed=1) (October 20, 2022)

### Enhancements

 * Support for Relax NG. See [lemminx#237](https://github.com/eclipse/lemminx/issues/237).
 * Support `xml.format.closingBracketNewLine` setting with experimental formatter. See [lemminx#1247](https://github.com/eclipse/lemminx/issues/1247).
 * Support `xml.format.xsiSchemaLocationSplit` setting with experimental formatter. See [lemminx#1246](https://github.com/eclipse/lemminx/issues/1246).
 * Support `xml.format.spaceBeforeEmptyCloseTag` setting with experimental formatter. See [lemminx#1245](https://github.com/eclipse/lemminx/issues/1245).
 * Support `xml.format.joinContentLines` setting with experimental formatter. See [lemminx#1244](https://github.com/eclipse/lemminx/issues/1244).
 * Support `xml.format.joinCommentLines` setting with experimental formatter. See [lemminx#1243](https://github.com/eclipse/lemminx/issues/1243).
 * Support `xml.format.preserveEmptyContent` setting with experimental formatter. See [lemminx#1242](https://github.com/eclipse/lemminx/issues/1242).
 * Support `xml.format.joinCDATALines` setting with experimental formatter. See [lemminx#1241](https://github.com/eclipse/lemminx/issues/1241).
 * Support `xml.format.preservedNewlines` setting with experimental formatter. See [lemminx#1240](https://github.com/eclipse/lemminx/issues/1240).
 * Support `xml.format.enforceQuoteStyle` setting with experimental formatter. See [lemminx#1239](https://github.com/eclipse/lemminx/issues/1239).
 * Support `xml.format.emptyElements` setting with experimental formatter. See [lemminx#1238](https://github.com/eclipse/lemminx/issues/1238).
 * Set `xml.format.xsiSchemaLocationSplit` as `onPair` by default. See [#749](https://github.com/redhat-developer/vscode-xml/issues/749).
 * Set `xml.format.preserveAttributeLineBreaks` to `true` by default. See [#748](https://github.com/redhat-developer/vscode-xml/issues/748). 
 * Provide comment formatting for experimental formatter. See [lemminx#1259](https://github.com/eclipse/lemminx/issues/1259).
 * Suppress validation kinds based on file pattern. See [#774](https://github.com/redhat-developer/vscode-xml/pull/774).
 * Report only XML syntax error for *.exsd files. See [#782](https://github.com/redhat-developer/vscode-xml/pull/782). 
 * Place relevant information on the first line of error messages. See [lemminx#1145](https://github.com/eclipse/lemminx/issues/1145).
 * Validate uri of XML catalog. See [lemminx#823](https://github.com/eclipse/lemminx/issues/823).
 * Improve error message for download error. See [#763](https://github.com/redhat-developer/vscode-xml/issues/763). 
 * CodeAction for `cvc-complex-type.2.4.b`: `insert all expected` vs. `insert all possible`. See [lemminx#1255](https://github.com/eclipse/lemminx/issues/1255).
 * Do not complete paths in attr unless beginning of value looks like a path. See [lemminx#1293](https://github.com/eclipse/lemminx/pull/1293).
 * Add command `Restart Language Server`. See [#539](https://github.com/redhat-developer/vscode-xml/issues/539). 
 * Use the HTTP proxy configuration for HTTPS as well. See [lemminx#1253](https://github.com/eclipse/lemminx/pull/1253).
 * Add `usesOnlineServices` tag. See [#701](https://github.com/redhat-developer/vscode-xml/pull/701).
 * Replace `find-java-home` with `jdk-utils`. See [#627](https://github.com/redhat-developer/vscode-xml/issues/627).

### Bug Fixes

 * Autocompletion of attribute values won't display documentation. See [#736](https://github.com/redhat-developer/vscode-xml/issues/736).
 * Annotations found in base complex type not shown on hover. See [lemminx#1268](https://github.com/eclipse/lemminx/pull/1268).
 * Format is wrong with multiple line content. See [#600](https://github.com/redhat-developer/vscode-xml/issues/600).
 * Format CDATA sections without adding new lines. See [lemminx#1193](https://github.com/eclipseEnable dependabot/lemminx/issues/1193).
 * Formatting with `xml.format.emptyElements`: `expand` chokes on malformed XML. See [lemminx#650](https://github.com/eclipse/lemminx/issues/650).
 * Fix format problem with multiple root elements. See [#634](https://github.com/redhat-developer/vscode-xml/issues/634).

### Build
 
 * Make sure that 'vsce' is installed in nodes that use it. See [#789](https://github.com/redhat-developer/vscode-xml/pull/789).
 * Explicitly set 'main' as target branch for cloning of lemminx repo. See [#750](https://github.com/redhat-developer/vscode-xml/pull/750).
 * Unit tests should not store data in the `.lemminx` folder under the user's home directory. See [lemminx#1265](https://github.com/eclipse/lemminx/issues/1265).
 * Set up linting for vscode-xml. See [#438](https://github.com/redhat-developer/vscode-xml/issues/438).
 * Remove darwin-arm64 platform from generic publishing call. See [#734](https://github.com/redhat-developer/vscode-xml/pull/734).
 * Server binaries for "osx-x86_64" are not found. See [#729](https://github.com/redhat-developer/vscode-xml/issues/729).
 * Update badges, add "installs" badge. See [#767](https://github.com/redhat-developer/vscode-xml/pull/767) and [#766](https://github.com/redhat-developer/vscode-xml/issues/766).
 * Bump terser from 5.6.1 to 5.14.2. See [#741](https://github.com/redhat-developer/vscode-xml/pull/741).

### Other

 * Fix typo with foldings settings. See [#771](https://github.com/redhat-developer/vscode-xml/pull/771).
 * Added documentation for `XML: Restart Language Server`. See [#743](https://github.com/redhat-developer/vscode-xml/pull/743).
 
## [0.21.0](https://github.com/redhat-developer/vscode-xml/milestone/29?closed=1) (June 30, 2022)

### Enhancements

 * Add button to double heap size on OOM. See [#718](https://github.com/redhat-developer/vscode-xml/pull/718).
 * CodeAction for cvc-elt.1.a. See [#599](https://github.com/redhat-developer/vscode-xml/issues/599).
 * TextMate grammar for *.dtd files. See [#313](https://github.com/redhat-developer/vscode-xml/issues/313).
 * CodeAction for cvc-complex-type.2.4.b. See [lemminx#1218](https://github.com/eclipse/lemminx/issues/1218).
 * Support folding for <!DOCTYPE. See [lemminx#1213](https://github.com/eclipse/lemminx/issues/1213).
 * Added folding setting to keep displaying the closing tag after folding. See [lemminx#1209](https://github.com/eclipse/lemminx/pull/1209).
 * Provide basic experimental formatter which supports invalid XML. See [lemminx#1195](https://github.com/eclipse/lemminx/issues/1195), [lemminx#1041](https://github.com/eclipse/lemminx/issues/1041), [lemminx#1034](https://github.com/eclipse/lemminx/issues/1034), [lemminx#679](https://github.com/eclipse/lemminx/issues/679), [lemminx#675](https://github.com/eclipse/lemminx/issues/675), [lemminx#305](https://github.com/eclipse/lemminx/issues/305).
 * Format with xml:space. See [lemminx#826](https://github.com/eclipse/lemminx/issues/826).
 * Code action for `SemicolonRequiredInReference`. See [lemminx#665](https://github.com/eclipse/lemminx/issues/665).
 * Improve XML formatter (option to have Tags in the same line). See [lemminx#594](https://github.com/eclipse/lemminx/issues/594).

### Performance

 * Cancel process of code action. See [lemminx#1220](https://github.com/eclipse/lemminx/issues/1220).
 * Parse of DOM document should be not done in a Thread. See [lemminx#1216](https://github.com/eclipse/lemminx/pull/1216).
 * Improve memory for DOM parser & XML scanner. See [lemminx#1211](https://github.com/eclipse/lemminx/pull/1211), [lemminx#1206](https://github.com/eclipse/lemminx/pull/1206).
 * Wait a bit after change before sending diagnostics. See [lemminx#1162](https://github.com/eclipse/lemminx/issues/1162).
 * Implement `codeAction/resolve` & `completionItem/resolve`. See [lemminx#941](https://github.com/eclipse/lemminx/issues/941), [lemminx#616](https://github.com/eclipse/lemminx/issues/616).

### Bug Fixes

 * `externalXmlSettings.xmlFileAssociations` not used in `getXMLSettings`. See [#698](https://github.com/redhat-developer/vscode-xml/issues/698).
 * DOCTYPE entities interfering with hover annotation display of tags / attributes. See [lemminx#1212](https://github.com/eclipse/lemminx/pull/1212).
 * Incorrect error range for `cvc-identity-constraint.4.1`. See [lemminx#1210](https://github.com/eclipse/lemminx/issues/1210).
 * Resolve uri as system with XML catalog. See [lemminx#1199](https://github.com/eclipse/lemminx/issues/1199).
 * Added permission check and window error message for LemMinx binary. See [#695](https://github.com/redhat-developer/vscode-xml/pull/695).
 * After a tag is collapsed, the content of the entire tag cannot be deleted. See [#690](https://github.com/redhat-developer/vscode-xml/issues/690).

### Build

 * Use platform specific `.vsix` files, and package the lemminx binary into the `.vsix`. See [#593](https://github.com/redhat-developer/vscode-xml/issues/593).
 * Fix native image build on Windows builders. See [#721](https://github.com/redhat-developer/vscode-xml/pull/721).
 * Add LemMinX binary artifacts to release tab only on new changes. See [#706](https://github.com/redhat-developer/vscode-xml/pull/706).
 * Automatically publish latest snapshot build on Release page. See [#656](https://github.com/redhat-developer/vscode-xml/issues/656).

### Other

 * Add DCO information to `CONTRIBUTING.md`. See [#723](https://github.com/redhat-developer/vscode-xml/issues/723).

## [0.20.0](https://github.com/redhat-developer/vscode-xml/milestone/28?closed=1) (March 29, 2022)

### Enhancements

 * Improve DTD/XSD security with regard to remote resources. See [#671](https://github.com/redhat-developer/vscode-xml/issues/671).
 * Closing tags should be included in the code folding range. See [lemminx#1178](https://github.com/eclipse/lemminx/issues/1178).

### Bug Fixes

 * NPE on xsd datatype autocompletion in binary mode. See [lemminx#1189](https://github.com/eclipse/lemminx/issues/1189).
 * Completion for prefix of attribute name. See [lemminx#1133](https://github.com/eclipse/lemminx/issues/1133).

### Other

 * Add support to download binaries from GitHub Releases. See [#685](https://github.com/redhat-developer/vscode-xml/pull/685).
 * Fix GraalVM Native Image Builds on Jenkins. See [#681](https://github.com/redhat-developer/vscode-xml/pull/681).
 * Update GraalVM version used in binary verification builds to x.y.z. See [lemminx#1158](https://github.com/eclipse/lemminx/issues/1158).

## [0.19.1](https://github.com/redhat-developer/vscode-xml/milestone/27?closed=1) (February 15, 2022)

### Bug Fixes

 * Fix endless diagnostic publishing when validation is disabled. See [lemminx#1175](https://github.com/eclipse/lemminx/issues/1175).

## [0.19.0](https://github.com/redhat-developer/vscode-xml/milestone/26?closed=1) (February 14, 2022)

### Enhancements

 * Basic support for parameter entities. See [lemminx#1167](https://github.com/eclipse/lemminx/issues/1167).
 * Support for document link DTD entity SYSTEM. See [lemminx#1165](https://github.com/eclipse/lemminx/issues/1165).

### Bug Fixes

 * Bad SYSTEM for DTD DocType and Entity breaks the XML validation. See [#647](https://github.com/redhat-developer/vscode-xml/issues/647).
 * Prevent suspicious directory traversal. See [lemminx#1171](https://github.com/eclipse/lemminx/pull/1171).
 * Limit resource downloads to http, https and ftp and prevent insecure redirects. See [lemminx#1174](https://github.com/eclipse/lemminx/pull/1174).
 * Bump follow-redirects from 1.14.7 to 1.14.8. See [#647](https://github.com/redhat-developer/vscode-xml/issues/659).

### Build

 * Eliminate need for downloading just-released binary checksums. See [#650](https://github.com/redhat-developer/vscode-xml/pull/650).

## [0.18.3](https://github.com/redhat-developer/vscode-xml/milestone/24?closed=1) (February 2, 2022)

### Enhancements
 * Support more customization for attribute elements in document symbols protocol. See [#633](https://github.com/redhat-developer/vscode-xml/issues/633).
 * Add 'telemetry' tag to redhat.telemetry.enabled preference. See [#643](https://github.com/redhat-developer/vscode-xml/pull/643).

### Bug Fixes
 * End Tag completion should be given priority above some other proposals. See [eclipse/lemminx#1150](https://github.com/eclipse/lemminx/issues/1150).
 * 'No definition found' when using 'Go to Definition' for types defined in imported XSD. See [#632](https://github.com/redhat-developer/vscode-xml/issues/632).
 * Add option to control downloading of external schema resources. See [#640](https://github.com/redhat-developer/vscode-xml/pull/640).
 * Invalid "schemaLocation" is not reported. See [eclipse/lemminx#1143](https://github.com/eclipse/lemminx/issues/1143).
 * NPE on renaming a namespaced tag with no corresponding ending tag. See [eclipse/lemminx#1139](https://github.com/eclipse/lemminx/issues/1139).
 * Updated Xerces to 2.12.2. See [eclipse/lemminx#1156](https://github.com/eclipse/lemminx/pull/1156).
 * Update Gson to 2.8.9. See [eclipse/lemminx#1161](https://github.com/eclipse/lemminx/pull/1161).

### Others
 * Use curl instead of wget to be consistent with usage. See [#639](https://github.com/redhat-developer/vscode-xml/pull/639).

## [0.18.2](https://github.com/redhat-developer/vscode-xml/milestone/24?closed=1) (December 14, 2021)

### Enhancements

 * Improve xsd-based quick-fix suggestions. See [#618](https://github.com/redhat-developer/vscode-xml/issues/618).

### Bug Fixes

 * Reduce Telemetry volume for `server.document.open`. See [#620](https://github.com/redhat-developer/vscode-xml/issues/620).
 * Renaming Tags with namespaces duplicates namespace. See [#621](https://github.com/redhat-developer/vscode-xml/issues/621).
 * Add note in binary requirements for Linux distros lacking libc. See [#619](https://github.com/redhat-developer/vscode-xml/pull/619).

## [0.18.1](https://github.com/redhat-developer/vscode-xml/milestone/23?closed=1) (3 November, 2021)

### Enhancements

 * File association pattern validation. See [#586](https://github.com/redhat-developer/vscode-xml/issues/586).
 * Binding grammar/schema with file associations. See [#573](https://github.com/redhat-developer/vscode-xml/issues/573).
 * Report schema identifier of XML document through telemetry event. See [eclipse/lemminx#1105](https://github.com/eclipse/lemminx/issues/1105).

### Bug Fixes

 * Handle potentially undefined workspace uri. See [#606](https://github.com/redhat-developer/vscode-xml/pull/606).
 * Fix issue preventing relative symbolic links from being correctly resolved. See [#601](https://github.com/redhat-developer/vscode-xml/issues/601).
 * Aggregate errors in xsd:import|include@schemaLocation for referenced grammar which have errors. See [#596](https://github.com/redhat-developer/vscode-xml/issues/596).
 * Disable external entities when using SAX parser. See [eclipse/lemminx#1104](https://github.com/eclipse/lemminx/pull/1104).
 * Fix recommended tsl-problem-matcher id. See [#608](https://github.com/redhat-developer/vscode-xml/pull/608).

### Others

 * Update vscode-redhat-telemetry to 0.4.2. See [#595](https://github.com/redhat-developer/vscode-xml/pull/595).
 * Compress documentation image/gif space. See [#568](https://github.com/redhat-developer/vscode-xml/issues/568).

## [0.18.0](https://github.com/redhat-developer/vscode-xml/milestone/22?closed=1) (August 10, 2021)

### Enhancements

 * Added CodeLens that displays referenced grammars at the top of an XML file. See [#569](https://github.com/redhat-developer/vscode-xml/pull/569).
 * Added CodeAction to bind an XML document to an existing schema. See [#515](https://github.com/redhat-developer/vscode-xml/issues/515).
 * If the workspace is not trusted, "Resolve external entities" is set to false. See [#537](https://github.com/redhat-developer/vscode-xml/issues/537).
 * Command to bind an XML document to an existing schema. See [#514](https://github.com/redhat-developer/vscode-xml/issues/514).
 * Collect telemetry data about text documents that are opened: file extension, grammar binding strategy, grammar resolving strategy. See [eclipse/lemminx#1066](https://github.com/eclipse/lemminx/issues/1066).
 * Improved documentation. See [#543](https://github.com/redhat-developer/vscode-xml/issues/543), [#546](https://github.com/redhat-developer/vscode-xml/pull/546), [#550](https://github.com/redhat-developer/vscode-xml/pull/550), [#560](https://github.com/redhat-developer/vscode-xml/issues/560), [#561](https://github.com/redhat-developer/vscode-xml/issues/561), [#562](https://github.com/redhat-developer/vscode-xml/issues/562), [#567](https://github.com/redhat-developer/vscode-xml/issues/567).

### Bug Fixes

 * Fixed stackoverflow and resource leak when calculating folding ranges. See [#538](https://github.com/redhat-developer/vscode-xml/issues/538).
 * Aligned tag closing bracket with attribute when `splitAttributes` and `closingBracketNewLine` are enabled. See [#516](https://github.com/redhat-developer/vscode-xml/issues/516).
 * Fixed `src-import.3.1` error range. See [eclipse/lemminx#1075](https://github.com/eclipse/lemminx/issues/1075).
 * Fixed `src-import.3.2` error range. See [eclipse/lemminx#1069](https://github.com/eclipse/lemminx/issues/1069).
 * Adding closing bracket (`>`) in attribute quotation marks causes repeated auto-complete of the closing tag. See [#547](https://github.com/redhat-developer/vscode-xml/issues/547).
 * Wrong minimal engine 1.37.0 mentioned instead of 1.52.0. See [#554](https://github.com/redhat-developer/vscode-xml/issues/554).
 * Prevent XML language server from restarting when it crashes due to running out of memory. See [#527](https://github.com/redhat-developer/vscode-xml/issues/527).

## [0.17.0](https://github.com/redhat-developer/vscode-xml/milestone/21?closed=1) (June 28, 2021)

### Enhancements
 * Added `closingBracketNewLine` formatting option. See [#508](https://github.com/redhat-developer/vscode-xml/pull/508).
 * Support workspace trust. See [#506](https://github.com/redhat-developer/vscode-xml/issues/506).
 * Optimize images size. See [#497](https://github.com/redhat-developer/vscode-xml/pull/497).
 * Better handling of failed binary downloads. See [#492](https://github.com/redhat-developer/vscode-xml/issues/492).
 * Update to vscode language client 7. See [#478](https://github.com/redhat-developer/vscode-xml/issues/478).
 * Bind XSD, DTD with CodeLens. See [#395](https://github.com/redhat-developer/vscode-xml/issues/395).
 * Added Auto Rename Tag. See [#130](https://github.com/redhat-developer/vscode-xml/issues/130).
 * Promote features of `vscode-xml` in documentation. See [#475](https://github.com/redhat-developer/vscode-xml/issues/475).
 * Upgrade `@redhat-developer/vscode-redhat-telemetry` to 0.1.1. See [#504](https://github.com/redhat-developer/vscode-xml/issues/504).
 * Support for `textDocument/selectionRange`. See [eclipse/lemminx#1021](https://github.com/eclipse/lemminx/issues/1021).

### Bug Fixes
 * Error in show reference request when using binary. See [#513](https://github.com/redhat-developer/vscode-xml/issues/513).
 * Adapt `.vscodeignore` to the new path matching strategy. See [#510](https://github.com/redhat-developer/vscode-xml/issues/510).
 * Fixed internal documentation parent directory link support. See [#499](https://github.com/redhat-developer/vscode-xml/issues/499).
 * Automatically closing tags in multi-cursor mode only closes one tag. See [#225](https://github.com/redhat-developer/vscode-xml/issues/225).
 * Bump browserslist from 4.16.3 to 4.16.6 to fix security vulnerability. See [#482](https://github.com/redhat-developer/vscode-xml/pull/482).
 * Fixed 'Go To References' in binary. See [eclipse/lemminx#1059](https://github.com/eclipse/lemminx/pull/1059).
 * CodeLens does not work in binary. See [eclipse/lemminx#1046](https://github.com/eclipse/lemminx/issues/1046).
 * Error while saving file to cache on Windows OS (PosixFileAttributeView not supported). See [eclipse/lemminx#734](https://github.com/eclipse/lemminx/issues/734).
 * Extension doesn't start when running in vscode < 1.55. See [#520](https://github.com/redhat-developer/vscode-xml/pull/520).
 * Language server remains running after VS Code stops. See [#530](https://github.com/redhat-developer/vscode-xml/pull/530).

## [0.16.1](https://github.com/redhat-developer/vscode-xml/milestone/20?closed=1) (May 18, 2021)

### Enhancements

 * Improve the error range for unterminated elements, and use `relatedInformation` to show the expected close tag placement. See [eclipse/lemminx#963](https://github.com/eclipse/lemminx/issues/963).
 * Add setting `xml.completion.autoCloseRemovesContent` to prevent auto self-closing feature from deleting content. See [#440](https://github.com/redhat-developer/vscode-xml/issues/440).
 * Rename telemetry events. See [#453](https://github.com/redhat-developer/vscode-xml/pull/453).
 * Output the language server error stream during development. See [eclipse/lemminx#1019](https://github.com/eclipse/lemminx/issues/1019).
 * Build and distribute a static binary for Linux. See [#457](https://github.com/redhat-developer/vscode-xml/issues/457).

### Bug Fixes

 * Fix `xml.validation.noGrammar` setting. See [#467](https://github.com/redhat-developer/vscode-xml/issues/467).
 * Fix XML 1.1 support in the binary server. See [eclipse/lemminx#1027](https://github.com/eclipse/lemminx/issues/1027).
 * Fix revalidation commands in the binary server. See [eclipse/lemminx#1031](https://github.com/eclipse/lemminx/issues/1031).
 * Do not override user's `files.trimTrailingWhitespace` in XML files. See [#299](https://github.com/redhat-developer/vscode-xml/issues/299).
 * Use the default npm registry in `package-lock.json`. See [#465](https://github.com/redhat-developer/vscode-xml/pull/465).
 * Fix range formatting in the binary server. See [eclipse/lemminx#1035](https://github.com/eclipse/lemminx/issues/1035).
 * Mitigate Billion Laughs vulnerability. See [#476](https://github.com/redhat-developer/vscode-xml/issues/476).

## [0.16.0](https://github.com/redhat-developer/vscode-xml/milestone/19?closed=1) (April 13, 2021)

### Enhancements

 * Add a progress bar to the binary server download. See [#433](https://github.com/redhat-developer/vscode-xml/issues/433).
 * Collect Telemetry data. See [#415](https://github.com/redhat-developer/vscode-xml/issues/415).
 * License change from EPL-1.0 to EPL-2.0. See [#392](https://github.com/redhat-developer/vscode-xml/issues/392).
 * Configure language server proxy based on a`http.proxyHost` and `http.proxyAuthorization`. See [#416](https://github.com/redhat-developer/vscode-xml/issues/416).

### Bug Fixes

 * Wait for the language server to stop before exiting. See [#437](https://github.com/redhat-developer/vscode-xml/pull/437).
 * Use `User-Agent: LemMinX` when downloading schemas to prevent HTTP 403 when using Java 8. See [#429](https://github.com/redhat-developer/vscode-xml/issues/429).
 * Fix rename not completing when using the binary. See [#424](https://github.com/redhat-developer/vscode-xml/issues/424).
 * Fix a regression where the vscode-xml API was not returned when calling extension.ts -> activate(). See [#418](https://github.com/redhat-developer/vscode-xml/issues/418).
 * Fix URL for extensions. See [#413](https://github.com/redhat-developer/vscode-xml/pull/413).
 * Notify the user when the language server fails to start. See [#409](https://github.com/redhat-developer/vscode-xml/issues/409).
 * Fix NPE when hovering on a malformed document. See [eclipse/lemminx#984](https://github.com/eclipse/lemminx/issues/984).
 * `trimTrailingWhitespace` option is not respected by `textDocument/formatting`. See [eclipse/lemminx#827](https://github.com/eclipse/lemminx/issues/827).
 * Fix auto close tags in XSLT files. See [#446](https://github.com/redhat-developer/vscode-xml/issues/446)

## [0.15.0](https://github.com/redhat-developer/vscode-xml/milestone/18?closed=1) (2 February, 2021)

### Enhancements

 * Run a binary executable version of the language server to avoid Java requirement. See [#316](https://github.com/redhat-developer/vscode-xml/pull/316).
 * Add new formatting setting `xml.format.splitAttributesIndentSize`. See [#386](https://github.com/redhat-developer/vscode-xml/pull/386).
 * Disable XSD validation when `xsi:schemaLocation` doesn't declare the namespace for the document element root. See [#390](https://github.com/redhat-developer/vscode-xml/pull/390).
 * Manage namespaces / prefix validation with a setting. See [#391](https://github.com/redhat-developer/vscode-xml/pull/391).
 * Add documentation for debugging external LemMinX extensions. See [#380](https://github.com/redhat-developer/vscode-xml/issues/380).
 * XML catalog schema is now built-in. See [#375](https://github.com/redhat-developer/vscode-xml/issues/375).

### Bug Fixes

 * Don't add trailing space to processing instructions. See [#372](https://github.com/redhat-developer/vscode-xml/issues/372).
 * LemMinX no longer crashes if a LemMinX extension class cannot be created. See [eclipse/lemminx#967](https://github.com/eclipse/lemminx/issues/967).
 * Single `<` no longer has code action to close with `/>`. See [#373](https://github.com/redhat-developer/vscode-xml/issues/373).
 * Catch errors from any participants. See [eclipse/lemminx#946](https://github.com/eclipse/lemminx/issues/946).
 * Avoid sending duplicate `client/registerCapability` for `workspace/executeCommand`. See [eclipse/lemminx#937](https://github.com/eclipse/lemminx/issues/937).
 * Use `kill -0` instead of `ps -p` in `ParentProcessWatcher`. See [eclipse/lemminx#936](https://github.com/eclipse/lemminx/issues/936).
 * Prevent `ClassCastException` when generating document links for XML catalogs. See [eclipse/lemminx#932](https://github.com/eclipse/lemminx/issues/932).
 * Register `org.eclipse.lsp4j.FileEvent` for reflection. See [eclipse/lemminx#979](https://github.com/eclipse/lemminx/issues/979).
 * Prevent URLs in `uri` attributes in catalogs from raising exceptions. See [eclipse/lemminx#977](https://github.com/eclipse/lemminx/issues/977).
 * Update find-java-home to improve automatic locating of Java. See [#374](https://github.com/redhat-developer/vscode-xml/issues/374).
 * Fix broken example XML document in the documentation. See [#394](https://github.com/redhat-developer/vscode-xml/issues/394).
 * Fix link to Extensions.md page from README.md. See [#379](https://github.com/redhat-developer/vscode-xml/pull/379).
 * Fix link to Extensions.md page from Preferences.md. See [#401](https://github.com/redhat-developer/vscode-xml/issues/401).

## [0.14.0](https://github.com/redhat-developer/vscode-xml/milestone/17?closed=1) (10 November, 2020)

### Enhancements

 * Allow globs in `xml.javaExtensions`. See [#324](https://github.com/redhat-developer/vscode-xml/pull/324).
 * Add links to the wiki in the settings. See [#322](https://github.com/redhat-developer/vscode-xml/issues/322).
 * Support file path variables in `xml.fileAssociations`. See [#307](https://github.com/redhat-developer/vscode-xml/issues/307).
 * Command to reload remote schema. See [#284](https://github.com/redhat-developer/vscode-xml/issues/284).
 * Customize symbols in the outline. See [#220](https://github.com/redhat-developer/vscode-xml/issues/220).
 * Publish releases to open-vsx.org. See [#287](https://github.com/redhat-developer/vscode-xml/pull/287).
 * Add documentation for `xml.symbols.showReferencedGrammar` setting. See [#335](https://github.com/redhat-developer/vscode-xml/issues/335).
 * Embed docs in vscode-xml. See [#326](https://github.com/redhat-developer/vscode-xml/issues/326).
 * Add LemMinX extensions via vscode user settings. See [#251](https://github.com/redhat-developer/vscode-xml/issues/251).
 * Outline should display referenced DTD / XSD from the current XML. See [lemminx#892](https://github.com/eclipse/lemminx/issues/892).
 * XML catalog `nextCatalog/@catalog` documentLink support. See [lemminx#845](https://github.com/eclipse/lemminx/issues/845).
 * Format for `xsi:schemaLocation`. See [lemminx#825](https://github.com/eclipse/lemminx/issues/825).
 * Document links in catalog's `<system uri="..." />`. See [lemminx#220](https://github.com/eclipse/lemminx/issues/220).

### Bug Fixes

 * Formatting comments which have no end should not generate `-->`. See [#347](https://github.com/redhat-developer/vscode-xml/issues/347).
 * Completion & hover based on XSD with `elementFormDefault="unqualified"` doesn't work. See [#311](https://github.com/redhat-developer/vscode-xml/issues/311).
 * Don't send invalid catalog notifications for paths with file schemes. See [#289](https://github.com/redhat-developer/vscode-xml/issues/289).
 * EntityNotDeclared quick fix doesn't use the proper indentation settings. See [#267](https://github.com/redhat-developer/vscode-xml/issues/267).
 * XSD with `targetNamespace` cannot be used with `xml.fileAssociations`. See [#223](https://github.com/redhat-developer/vscode-xml/issues/223).
 * `xml.fileAssociations` does not work with DTD files. See [#184](https://github.com/redhat-developer/vscode-xml/issues/184).
 * Remove 'Configuration' from XML preferences category name. See [#341](https://github.com/redhat-developer/vscode-xml/pull/341).
 * Avoid duplication of documentation between extension and wiki. See [#331](https://github.com/redhat-developer/vscode-xml/issues/331).
 * Stop the XMLServerLauncher process when the extension is deactivated. See [#303](https://github.com/redhat-developer/vscode-xml/issues/303).
 * Update dependencies to fix security vulnerabilities. See [#300](https://github.com/redhat-developer/vscode-xml/pull/300).
 * When associating a DTD through `<?xml-model...?>`, DTD-related errors should be aggregated. See [lemminx#918](https://github.com/eclipse/lemminx/issues/918).
 * Can't use XML catalog with XSD files that have `<xs:include />`. See [lemminx#914](https://github.com/eclipse/lemminx/issues/914).
 * Empty log file string crashes the server. See [lemminx#904](https://github.com/eclipse/lemminx/issues/904).
 * Incorrect diagnostic error range for `MSG_SPACE_REQUIRED_BEFORE_ELEMENT_TYPE_IN_ELEMENTDECL`. See [lemminx#902](https://github.com/eclipse/lemminx/issues/902).
 * CodeAction which raises an Exception prevents other CodeActions from being generated. See [lemminx#900](https://github.com/eclipse/lemminx/issues/900).
 * Symbols Max Items Computed doesn't work for 0. See [lemminx#898](https://github.com/eclipse/lemminx/issues/898).
 * Code Action for `</` with no matching open tag doesn't fix content. See [lemminx#889](https://github.com/eclipse/lemminx/issues/889).
 * Incorrect error range for cvc-complex-type.2.3. See [lemminx#885](https://github.com/eclipse/lemminx/issues/885).
 * Code Action to close root element closing tag inserts wrong closing tag. See [lemminx#878](https://github.com/eclipse/lemminx/issues/878).
 * Improve ETagRequired error range. See [lemminx#876](https://github.com/eclipse/lemminx/issues/876).
 * Improve error range for ETagUnterminated . See [lemminx#875](https://github.com/eclipse/lemminx/issues/875).
 * Error range for empty element cvc-datatype-valid.1.2.3. See [lemminx#871](https://github.com/eclipse/lemminx/issues/871).
 * Incorrect error range for cvc-datatype-valid.1.2.3. See [lemminx#864](https://github.com/eclipse/lemminx/issues/864).
 * `StringIndexOutOfBoundsException` in `EntityNotDeclaredCodeAction.getEntityName`. See [lemminx#862](https://github.com/eclipse/lemminx/issues/862).
 * Infinite loop inside `LSPMessageFormatter` for some cases. See [lemminx#856](https://github.com/eclipse/lemminx/issues/856).
 * XML validation should aggregate DTD errors in doctype. See [lemminx#853](https://github.com/eclipse/lemminx/issues/853).
 * DTD hyperlink with XML catalog and `PUBLIC` declaration doesn't work. See [lemminx#850](https://github.com/eclipse/lemminx/issues/850).
 * XML completion based on DTD with XML catalog and `PUBLIC` declaration doesn't work. See [lemminx#849](https://github.com/eclipse/lemminx/issues/849).
 * DTD validation doesn't work with XML catalog and `PUBLIC` declaration. See [lemminx#847](https://github.com/eclipse/lemminx/issues/847).
 * Null Pointer Exception in catalog extension. See [lemminx#833](https://github.com/eclipse/lemminx/issues/833).
 * XML validation should aggregate XSD errors where is referenced. See [lemminx#768](https://github.com/eclipse/lemminx/issues/768).
 * `completionRequest.getReplaceRange()` is erroneous in text that contains `/`. See [lemminx#723](https://github.com/eclipse/lemminx/issues/723).

## [0.13.0](https://github.com/redhat-developer/vscode-xml/milestone/16?closed=1) (July 6, 2020)

### Enhancements

 * Formatting support for trim trailing whitespace. See [#250](https://github.com/redhat-developer/vscode-xml/issues/250).
 * Warning message when one of the `xml.catalogs` paths cannot be found. See [#217](https://github.com/redhat-developer/vscode-xml/issues/217).
 * Grammar generator: generate a grammar from an XML document. See [lemminx#778](https://github.com/eclipse/lemminx/issues/778).
 * Bind XML document with no grammar constraints to generated XSD / DTD. See [lemminx#151](https://github.com/eclipse/lemminx/issues/151).
 * Quick fix to create missing `xsi:noNamespaceSchemaLocation` and generate XSD that adheres to current XML document. See [lemminx#702](https://github.com/eclipse/lemminx/issues/702).
 * Highlight the XSD file name in `xsi:schemaLocation` when reporting an invalid or missing XSD file. See [lemminx#782](https://github.com/eclipse/lemminx/issues/782).
 * Add support for `textDocument/documentLink` for `xsi:schemaLocation`. See [lemminx#666](https://github.com/eclipse/lemminx/issues/666).
 * Sort snippets. See [lemminx#692](https://github.com/eclipse/lemminx/issues/692).
 * New snippet to generate a catalog. See [lemminx#708](https://github.com/eclipse/lemminx/issues/708).
 * New snippets for `xml-stylesheet`. See [lemminx#728](https://github.com/eclipse/lemminx/issues/728).

### Bug Fixes

 * Missing `xml-model` reference generates multiple similar warnings. See [#795](https://github.com/eclipse/lemminx/issues/795).
 * Fix line break being incorrectly added when `preserveAttrLineBreaks` is `true`. See [#780](https://github.com/eclipse/lemminx/pull/780).
 * Fix cases where spaces in file paths weren't accounted for. See [lemminx#749](https://github.com/eclipse/lemminx/issues/749).
 * Fix documentation "information" typo. See [lemminx#812](https://github.com/eclipse/lemminx/pull/812).

## [0.12.0](https://github.com/redhat-developer/vscode-xml/milestone/15?closed=1) (June 10, 2020)

### Enhancements

 * Add `xml.format.preserveAttributeLineBreaks` setting. See [#271](https://github.com/redhat-developer/vscode-xml/pull/271)
 * Missing Java now links to adoptopenjdk.net, for Mac Users. See [#270](https://github.com/redhat-developer/vscode-xml/pull/270)
 * Don't return hover when there's no documentation. See [#258](https://github.com/redhat-developer/vscode-xml/issues/258)
 * Improve formatting for processing instructions. See [#240](https://github.com/redhat-developer/vscode-xml/issues/240)
 * Provide `xml.symbols.maxItemsComputed` setting for outline. See [#237](https://github.com/redhat-developer/vscode-xml/issues/237)
 * Formatter expand/collapse/ignore empty XML tags. See [#219](https://github.com/redhat-developer/vscode-xml/issues/219)
 * Completion for `xsd:enumeration` inside of text node. See [#218](https://github.com/redhat-developer/vscode-xml/issues/218)
 * Formatting of newlines at EOF. See [#196](https://github.com/redhat-developer/vscode-xml/issues/196)
 * Disable cdata autocompletion when typing period. See [#179](https://github.com/redhat-developer/vscode-xml/issues/179)
 * Provide more server/build info on startup. See [lemminx#755](https://github.com/eclipse/lemminx/pull/755)
 * Add support for `textDocument/documentLink` for xs:import/schemaLocation. See [lemminx#733](https://github.com/eclipse/lemminx/issues/733)
 * Add support for `textDocument/documentLink` for xml-model/href. See [lemminx#712](https://github.com/eclipse/lemminx/issues/712)
 * Find definition for external declared entity. See [lemminx#706](https://github.com/eclipse/lemminx/issues/706)
 * Snippet to generate xml-model. See [lemminx#699](https://github.com/eclipse/lemminx/issues/699)
 * XML Completion based on DTD/XML Schema by using xml-model . See [lemminx#698](https://github.com/eclipse/lemminx/issues/698)
 * Validate XML with DTD/XML Schema by using xml-model. See [lemminx#697](https://github.com/eclipse/lemminx/issues/697)
 * Create hyperlink to DTD source on hover. See [lemminx#693](https://github.com/eclipse/lemminx/issues/693)
 * Add support for `textDocument/documentLink` for xs:include/schemaLocation. See [#689](https://github.com/eclipse/lemminx/issues/689)
 * Validate XML with DTD/XML Schema by using xml-model. See [lemminx#688](https://github.com/eclipse/lemminx/pull/688)
 * Remove spacing when formatting processing instruction. See [lemminx#670](https://github.com/eclipse/lemminx/pull/670)
 * Hover for referenced entities. See [lemminx#663](https://github.com/eclipse/lemminx/issues/663)
 * Completion for external declared entity. See [lemminx#660](https://github.com/eclipse/lemminx/issues/660)
 * Insert final newline depending on lsp4j formatting settings. See [lemminx#649](https://github.com/eclipse/lemminx/pull/649)
 * Hyperlink to open declared DTD files. See [lemminx#641](https://github.com/eclipse/lemminx/issues/641)
 * Manage snippet registry to write snippet in JSON. Adds new snippets. See [lemminx#640](https://github.com/eclipse/lemminx/issues/640)
 * Separate xsd:documentation and xsd:appinfo contents on hover and completion. See [lemminx#630](https://github.com/eclipse/lemminx/issues/630)
 * Find definition for locally declared entity. See [lemminx#625](https://github.com/eclipse/lemminx/issues/625)
 * CodeActions for RootElementTypeMustMatchDoctypedecl. See [lemminx#561](https://github.com/eclipse/lemminx/issues/561)
 * CodeAction for EntityNotDeclared. See [lemminx#532](https://github.com/eclipse/lemminx/issues/532)
 * Completion for locally declared entity. See [lemminx#520](https://github.com/eclipse/lemminx/issues/520)

### Bug Fixes

 * Don't set the -noverify flag on startup. See [#259](https://github.com/redhat-developer/vscode-xml/issues/259)
 * XML entities declared in a DTD are marked undeclared after XML file change. See [#234](https://github.com/redhat-developer/vscode-xml/issues/234)
 * Formatting breaks attributes containing quotes. See [#182](https://github.com/redhat-developer/vscode-xml/issues/182)
 * Too many logs after completion, hover with XML that contains DTD subset. See [lemminx#750](https://github.com/eclipse/lemminx/issues/750)
 * Fix collection of external entities depending on line ending. See [lemminx#744](https://github.com/eclipse/lemminx/pull/744)
 * No entity completion for externally declared SYSTEM and PUBLIC entities. See [lemminx#742](https://github.com/eclipse/lemminx/issues/742)
 * Entity documentation has no value for entities declared with SYSTEM OR PUBLIC. See [lemminx#741](https://github.com/eclipse/lemminx/issues/741)
 * Error while loading DOCTYPE subset : java.lang.NullPointerException. See [lemminx#739](https://github.com/eclipse/lemminx/issues/739)
 * NPE in ContentModelCompletionParticipant.addCompletionItem. See [lemminx#720](https://github.com/eclipse/lemminx/issues/720)
 * NPE in XMLCompletions collectAttributeNameSuggestions(). See [lemminx#719](https://github.com/eclipse/lemminx/issues/719)
 * Support advanced characters for entity name. See [lemminx#718](https://github.com/eclipse/lemminx/pull/718)
 * Fix error range TargetNamespace.1. See [lemminx#704](https://github.com/eclipse/lemminx/issues/704)
 * Fix error range TargetNamespace.2. See [lemminx#703](https://github.com/eclipse/lemminx/issues/703)
 * Fix cache result of external grammar info. See [lemminx#696](https://github.com/eclipse/lemminx/pull/696)
 * Read the cached XSD, DTD grammar file with lazy mode. See [lemminx#687](https://github.com/eclipse/lemminx/pull/687)
 * NPE with Codelens in empty XSD file. See [lemminx#684](https://github.com/eclipse/lemminx/issues/684)
 * Range formatting inserts `<null>` when formatting inside DOCTYPE element. See [lemminx#682](https://github.com/eclipse/lemminx/issues/682)
 * NPE in ContentModelCodeActionParticipant.doCodeAction#L47. See [lemminx#671](https://github.com/eclipse/lemminx/issues/671)
 * Fix error range for `SemicolonRequiredInReference`. See [lemminx#664](https://github.com/eclipse/lemminx/issues/664)
 * Don't generate end element on apply completion if it exists. See [lemminx#651](https://github.com/eclipse/lemminx/issues/651)
 * Quickfix to close open tag doesn't deal with attributes. See [lemminx#646](https://github.com/eclipse/lemminx/issues/646)
 * NPE with TypeDefinition. See [lemminx#629](https://github.com/eclipse/lemminx/issues/629)
 * MSG_ATTRIBUTE_NOT_DECLARED must highlight attribute name instead of attribute value. See [lemminx#623](https://github.com/eclipse/lemminx/pull/634)

### Build

* Fix debug mode detection. See [#266](https://github.com/redhat-developer/vscode-xml/pull/266)
* Make it easier to start XML language server with suspend. See [#257](https://github.com/redhat-developer/vscode-xml/issues/257)

## [0.11.0](https://github.com/redhat-developer/vscode-xml/milestone/14?closed=1) (March 25, 2020)

### Enhancements

 * Switched XML Language server from lsp4xml to [Eclipse LemMinX](https://github.com/eclipse/lemminx). See [lemminx#283](https://github.com/eclipse/lemminx/issues/283)

### Bug Fixes

 * Enumeration documentation is not displayed. See [lemminx#233](https://github.com/redhat-developer/vscode-xml/issues/233)
 * XSD download fails in recent versions. See [#226](https://github.com/redhat-developer/vscode-xml/issues/226)
 * Gracefully handle cancelled  `xml/closeTag` requests. See [#149](https://github.com/redhat-developer/vscode-xml/issues/149)
 * NPE when typing <?. See [lemminx#614](https://github.com/eclipse/lemminx/issues/614)
 * NPE when document contains an empty tag. See [lemminx#613](https://github.com/eclipse/lemminx/issues/613)
 * In Maven <configuration>, all known XML elements from schema are suggested as completion. See [lemminx#612](https://github.com/eclipse/lemminx/issues/612)
 * UTF-16 not supported. See [lemminx#611](https://github.com/eclipse/lemminx/issues/611)

## [0.10.1](https://github.com/redhat-developer/vscode-xml/milestone/13?closed=1) (December 15, 2019)

### Bug Fixes

* Temporarily removed experimental simultaneously editing of start/end tags causing editing issues in all of VS Code. See [#211](https://github.com/redhat-developer/vscode-xml/issues/211).

## [0.10.0](https://github.com/redhat-developer/vscode-xml/milestone/12?closed=1) (December 13, 2019)

### Enhancements

* (Experimental) Ability to edit start/end tag simultaneously under `xml.mirrorCursorOnMatchingTag` preference. Can be toggled on/off on Windows/Linux through `ctrl+shift+f2` and on Mac `cmd+shift+f2`. See [#130](https://github.com/redhat-developer/vscode-xml/issues/130).
* Allows File Associations to be used without Workspace. See [#202](https://github.com/redhat-developer/vscode-xml/issues/202).
* CodeAction for missing root end tag. See [#lsp4xml/595](https://github.com/angelozerr/lsp4xml/pull/595).
* DTD hover/completion support for documentation. See [#lsp4xml/592](https://github.com/angelozerr/lsp4xml/pull/592).
* CodeAction for similar looking element names if it doesn't match the schema. See [#lsp4xml/591](https://github.com/angelozerr/lsp4xml/pull/591).
* Navigation and intellisense for xs:include-ed types. See [#lsp4xml/579](https://github.com/angelozerr/lsp4xml/pull/579).
* Contribute to completion, hover .. with external JAR. See [#193](https://github.com/redhat-developer/vscode-xml/pull/193).
* Added documentation on how to contribute extensions to the XML LS. See [#197](https://github.com/redhat-developer/vscode-xml/pull/197).


### Bug Fixes

* xs:import code action was inserting inside the tag name. See [#lsp4xml/593](https://github.com/angelozerr/lsp4xml/pull/593).
* Prolog attribute completion was providing invalid values. See [#lsp4xml/587](https://github.com/angelozerr/lsp4xml/pull/587).
* getCurrentAttribute method was not returning the correct attribute name. See [#lsp4xml/584](https://github.com/angelozerr/lsp4xml/pull/584).
* Hover was not returning all hover responses. See [#lsp4xml/582](https://github.com/angelozerr/lsp4xml/pull/582).
* cvc-pattern error range fix. See [#lsp4xml/580](https://github.com/angelozerr/lsp4xml/pull/580).

## [0.9.1](https://github.com/redhat-developer/vscode-xml/milestone/11?closed=1) (October 17, 2019)

### Bug Fixes

 * XSD: IntelliSense and element substitutions. See [#186](https://github.com/redhat-developer/vscode-xml/issues/186)
 * Completion doesn't use file cache for included XML schema. See [lsp4xml#570](https://github.com/angelozerr/lsp4xml/pull/570)
 * Prevent from NPE validation with schemaLocaton and "schema.reference.4" error. See [lsp4xml#569](https://github.com/angelozerr/lsp4xml/pull/569)

### Performance

 * Improve performance and memory for validation by caching XML Schema / DTD. See [lsp4xml#534](https://github.com/angelozerr/lsp4xml/issues/534)

### Others

 * Reject download of resource which are not in the cache folder. See [lsp4xml#567](https://github.com/angelozerr/lsp4xml/pull/567)
 * Add xml.validation.disallowDocTypeDecl & xml.validation.resolveExternalEntities settings. See [#187](https://github.com/redhat-developer/vscode-xml/pull/187)
 * Added maven info. See [#148](https://github.com/redhat-developer/vscode-xml/pull/148)

## [0.9.0](https://github.com/redhat-developer/vscode-xml/milestone/10?closed=1) (September 10, 2019)

### Enhancements

 * Add support for `textDocument/documentHighlight` for DTD. See [lsp4xml#545](https://github.com/angelozerr/lsp4xml/issues/545)
 * Ability to `rename` a `complexType/@name` inside XML Schema. See [lsp4xml#454](https://github.com/angelozerr/lsp4xml/issues/454)
 * Add support for `textDocument/codeLens` for XML DTD. See [lsp4xml#252](https://github.com/angelozerr/lsp4xml/issues/252)
 * Add support for `textDocument/references` for DTD. See [lsp4xml#234](https://github.com/angelozerr/lsp4xml/issues/234)
 * Add support for `textDocument/definition` for DTD. See [lsp4xml#233](https://github.com/angelozerr/lsp4xml/issues/233)
 * `JDK changes` (xml.java.home or java.home) should be detected. See [#150](https://github.com/redhat-developer/vscode-xml/issues/150)

### Bug Fixes

 * Fix error range for `cvc-datatype-valid-1-2-1`. See [lsp4xml#323](https://github.com/angelozerr/lsp4xml/issues/323)
 * Support completion with `xs:any`. See [#177](https://github.com/redhat-developer/vscode-xml/issues/177)
 * Cache completion based on XML Schema/DTD. See [#172](https://github.com/redhat-developer/vscode-xml/issues/172)
 * Fixes issue with error messages not showing. See [lsp4xml#557](https://github.com/angelozerr/lsp4xml/pull/557)
 * Validation Error Message Fails on Certain Cases. See [lsp4xml#553](https://github.com/angelozerr/lsp4xml/issues/553)
 * Error range for `RootElementTypeMustMatchDoctypedecl`. See [lsp4xml#537](https://github.com/angelozerr/lsp4xml/issues/537)

## [0.8.0](https://github.com/redhat-developer/vscode-xml/milestone/9?closed=1) (July 23, 2019)

### Enhancements

 * `Markdown` support for `completion` and `hover` documentation. See [#32](https://github.com/redhat-developer/vscode-xml/issues/32)
 * Add completion for `comment` and `#region`. See [lsp4xml#54](https://github.com/angelozerr/lsp4xml/issues/54)
 * Add completion for `CDATA` block. See [#168](https://github.com/redhat-developer/vscode-xml/issues/168)
 * Find definition for start/end tag element. See [lsp4xml#535](https://github.com/angelozerr/lsp4xml/issues/535)
 * Show `relevant XML` completion options based on XML Schema. See [lsp4xm#347](https://github.com/angelozerr/lsp4xml/issues/347)
 * Improve `XSD source` information for XML completion. See [lsp4xm#529](https://github.com/angelozerr/lsp4xml/issues/529)
 * Add support for `textDocument/documentHighlight` for XML Schema types. See [lsp4xm#470](https://github.com/angelozerr/lsp4xml/issues/470)
 * Add support for `textDocument/completion` for xs:element/@name / xs:extension/@base. See [lsp4xm#451](https://github.com/angelozerr/lsp4xml/issues/451)
 * Add support for selective outline enablement per file. See [lsp4xm#427](https://github.com/angelozerr/lsp4xml/issues/427)
 * Parse `.ent` and `.mod` files as DTD files. See [lsp4xm#380](https://github.com/angelozerr/lsp4xml/issues/380)
 * Add support for `textDocument/typeDefinition` from XML to XMLSchema/DTD. See [lsp4xm#371](https://github.com/angelozerr/lsp4xml/issues/371)
 * Add support for `textDocument/definition` for XML Schema. See [lsp4xm#148](https://github.com/angelozerr/lsp4xml/issues/148)
 * Add support for `textDocument/references` for XML Schema types. See [lsp4xm#58](https://github.com/angelozerr/lsp4xml/issues/58)
 * Add support for `textDocument/codelens` for XML Schema types. See [lsp4xm#55](https://github.com/angelozerr/lsp4xml/issues/55)
 * Add support for clickable`XSD CodeLens`. See [lsp4xm#490](https://github.com/angelozerr/lsp4xml/issues/490)
 * Active editor cannot provide outline information. See [#166](https://github.com/redhat-developer/vscode-xml/issues/166)
 * Add XML support for unsaved XML, XSD and XSL files. See [#156](https://github.com/redhat-developer/vscode-xml/issues/156)
 * Trigger `textDocument/didSave` if an XSD file was changed externally from a different editor. See [#132](https://github.com/redhat-developer/vscode-xml/issues/132)
 * Improved XML validation when XSD files are saved. See [lsp4xm#506](https://github.com/angelozerr/lsp4xml/issues/506)

### Bug Fixes

 * Hover markup response ignored the hover client capability. See [lsp4xm#525](https://github.com/angelozerr/lsp4xml/issues/525)
 * Completion capability was lost in specific scenarios. See [lsp4xm#522](https://github.com/angelozerr/lsp4xml/issues/522)
 * Fixed NPE in  `textDocument/definition` in XSD files. See [lsp4xm#488](https://github.com/angelozerr/lsp4xml/issues/488)
 * Fix test with markdown on Windows OS. See [lsp4xm#487](https://github.com/angelozerr/lsp4xml/issues/487)
 * Fixed case sensitivity problems for element and attribute names. See [lsp4xm#433](https://github.com/angelozerr/lsp4xml/issues/433)
 * Selection formatting ignores attribute indentation preference. See [lsp4xm#429](https://github.com/angelozerr/lsp4xml/issues/429)
 * Fixed error range for `src-import.1.2`. See [lsp4xm#499](https://github.com/angelozerr/lsp4xml/issues/499)
 * Fixed error range for `s4s-elt-invalid-content.3`. See [lsp4xm#496](https://github.com/angelozerr/lsp4xml/issues/496)
 * Fixed error range for `EntityNotDeclared`. See [lsp4xm#518](https://github.com/angelozerr/lsp4xml/issues/518)
 * Fixed error range for `cvc-pattern-valid`. See [lsp4xm#477](https://github.com/angelozerr/lsp4xml/issues/477)
 * Fixed error range for `AttributePrefixUnbound`. See [lsp4xm#476](https://github.com/angelozerr/lsp4xml/issues/476)
 * Fixed error range for `EmptyTargetNamespace`. See [lsp4xm#472](https://github.com/angelozerr/lsp4xml/issues/472)
 * Fixed error range for `ct-props-correct.3`. See [lsp4xm#467](https://github.com/angelozerr/lsp4xml/issues/467)
 * Fixed error range for `sch-props-correct.2`. See [lsp4xm#462](https://github.com/angelozerr/lsp4xml/issues/462)
 * Fixed error range for `s4s-elt-must-match.2`. See [lsp4xm#458](https://github.com/angelozerr/lsp4xml/issues/458)
 * Fixed error range for `ct-props-correct.3`. See [lsp4xm#455](https://github.com/angelozerr/lsp4xml/issues/455)
 * Fixed error range for `src-ct.1`. See [lsp4xm#453](https://github.com/angelozerr/lsp4xml/issues/453)
 * Fixed error range for `duplicate attribute`. See [lsp4xm#452](https://github.com/angelozerr/lsp4xml/issues/452)
 * Fixed error range for `p-props-correct.2.1`. See [lsp4xm#436](https://github.com/angelozerr/lsp4xml/issues/436)
 * Fixed error range for `cos-all-limited.2`. See [lsp4xm#428](https://github.com/angelozerr/lsp4xml/issues/428)
 * Fixed error range for `src-element.3`. See [lsp4xm#420](https://github.com/angelozerr/lsp4xml/issues/420)
 * Documents with an Internal Subset DOCTYPE had stopped trying to bind. See [lsp4xm#379](https://github.com/angelozerr/lsp4xml/issues/379)
 * XML did not validate when bounded DTD file was not found. See [#167](https://github.com/redhat-developer/vscode-xml/issues/167)
 * Unexpected indentation after empty element and attribute. See [#159](https://github.com/redhat-developer/vscode-xml/issues/159)
 * Formatter inserts spaces in empty lines. See [lsp4xm#157](https://github.com/redhat-developer/vscode-xml/issues/157)
 * Plugin is not recognized as a XML formatter. See [#154](https://github.com/redhat-developer/vscode-xml/issues/154)
 * Fixed discrepancy in completion between prefixed and default namespaces. See [#87](https://github.com/redhat-developer/vscode-xml/issues/87)

### Performance

 * Improve XML Scanner performance. See [lsp4xm#444](https://github.com/angelozerr/lsp4xml/issues/444)
 * Use CompletableFuture to load DOMDocument. See [lsp4xm#439](https://github.com/angelozerr/lsp4xml/issues/439)
 * Feedback from memory. See [lsp4xm#438](https://github.com/angelozerr/lsp4xml/issues/438)
 * Improve performance of TextDocument update (in async) with TreeLineTracker. See [lsp4xm#426](https://github.com/angelozerr/lsp4xml/issues/426)
 * Test Large Files for Performance. See [lsp4xm#48](https://github.com/angelozerr/lsp4xml/issues/48)

## [0.7.0](https://github.com/redhat-developer/vscode-xml/milestone/8?closed=1) (June 11, 2019)

### Enhancements

* Display Java runtime used to launch the server (See Output view). See [lsp4xml#415](https://github.com/angelozerr/lsp4xml/pull/415).
* Added `xml.symbols.enabled` preference, to enable/disable Document Symbols. See [#151](https://github.com/redhat-developer/vscode-xml/pull/151).
* Added `xml.java.home` preference, to set the Java path. See [#145](https://github.com/redhat-developer/vscode-xml/issues/145).
* File completion in attribute value. See [lsp4xml#345](https://github.com/angelozerr/lsp4xml/issues/345).
* Support for JRE's. See [#152](https://github.com/redhat-developer/vscode-xml/pull/152).
* Validation when editing an XML Schema. See [lsp4xml#190](https://github.com/angelozerr/lsp4xml/issues/190).
* Added XML Prolog completion in DTD files. See [lsp4xml#267](https://github.com/angelozerr/lsp4xml/issues/267).
* Ability to rename a namespace/namespace renaming improvements. See [lsp4xml#366](https://github.com/angelozerr/lsp4xml/issues/366).
* Startup time for SVG DTD file completion was too slow. See [lsp4xml#397](https://github.com/angelozerr/lsp4xml/issues/397).
* Mark element source coming from XML Schema/DTD for completion. See [lsp4xml#210](https://github.com/angelozerr/lsp4xml/issues/210).
* Added Webpack support. See [#122](https://github.com/redhat-developer/vscode-xml/issues/122).

### Bug Fixes

* Memory usage improvements. See [lsp4xml#389](https://github.com/angelozerr/lsp4xml/issues/389).
* Fix completion source crash on Windows OS. See [lsp4xml#408](https://github.com/angelozerr/lsp4xml/pull/408).
* Fix error range for `ETagRequired`. See [lsp4xml#387](https://github.com/angelozerr/lsp4xml/issues/387).
* Fix error range for `cos-all-limited.2`. See [lsp4xml#407](https://github.com/angelozerr/lsp4xml/issues/407).
* Document Symbols only returns the 1st `ATTLIST` value. See [lsp4xml#265](https://github.com/angelozerr/lsp4xml/issues/265).
* Completion in SVG DTD file proposed duplicate completions. See [#141](https://github.com/redhat-developer/vscode-xml/issues/141).
* Indentation wasn't working properly on a certain case. See [#137](https://github.com/redhat-developer/vscode-xml/issues/137).
* Fix excessive autoclose calls. See [#153](https://github.com/redhat-developer/vscode-xml/pull/153).
* Fixed formatting range issues. See [lsp4xml#76](https://github.com/angelozerr/lsp4xml/issues/76).

## [0.6.0](https://github.com/redhat-developer/vscode-xml/milestone/7?closed=1) (May 22, 2019)

### Enhancements

* Attribute completion for both `xsi:schemaLocation` and `xsi:noNamespaceSchemaLocation` are independent of each other. See [#129](https://github.com/redhat-developer/vscode-xml/issues/129).
* Upgraded to lsp4j version 0.7.1. See [lsp4xml#370](https://github.com/angelozerr/lsp4xml/issues/370).
* Preference `xml.format.preservedNewLines` to preserve new lines on format. See [#133](https://github.com/redhat-developer/vscode-xml/pull/133).

### Bug Fixes

* Fixed error range for `cvc-complex-type.2.4.f`. See [lsp4xml#368](https://github.com/angelozerr/lsp4xml/issues/368).
* Fixed error range for `SchemaLocation` warning. See [lsp4xml#343](https://github.com/angelozerr/lsp4xml/issues/343).
* Fixed error range for `MarkupEntityMismatch`. See [lsp4xml#367](https://github.com/angelozerr/lsp4xml/issues/367).
* Missing schema would generate too many/redundant warnings. See [lsp4xml#336](https://github.com/angelozerr/lsp4xml/issues/336).
* Self-closing tag did not remove end tag if tag name contained uppercase characters. See [lsp4xml#354](https://github.com/angelozerr/lsp4xml/issues/354).
* Placing a `/` in an attribute value triggered autoclosing. See [#126](https://github.com/redhat-developer/vscode-xml/issues/126).
* Fixed 4 vulnerable npm dependencies. See [#139](https://github.com/redhat-developer/vscode-xml/pull/139).


## [0.5.1](https://github.com/redhat-developer/vscode-xml/milestone/6?closed=1) (April 08, 2019)

### Bug Fixes

* Fixed incorrect expansion of the `~` directory on Windows, for `xml.server.workDir`. See [#125](https://github.com/redhat-developer/vscode-xml/issues/125).


## [0.5.0](https://github.com/redhat-developer/vscode-xml/milestone/5?closed=1) (April 05, 2019)

### Enhancements

* More detailed completion for prolog. See [lsp4xml#155](https://github.com/angelozerr/lsp4xml/issues/155).
* Added completion for xmlns attribute. See [lsp4xml#208](https://github.com/angelozerr/lsp4xml/issues/208).
* Have value completion for `xmlns:xsi`. See [lsp4xml#326](https://github.com/angelozerr/lsp4xml/issues/326).
* Disabled ParentProcessWatcher on Windows. See [#116](https://github.com/redhat-developer/vscode-xml/pull/116).
* Autoclose self-closing tags. See [#113](https://github.com/redhat-developer/vscode-xml/pull/113).
* Don't autoclose tag if the closing tag already exists. See [#113](https://github.com/redhat-developer/vscode-xml/pull/113).
* Changing the content of an XML Schema triggers validation. See [lsp4xml#213](https://github.com/angelozerr/lsp4xml/issues/213).
* Preference `xml.server.workDir` to set schema cache folder. See [lsp4xml#222](https://github.com/angelozerr/lsp4xml/issues/222).
* Code action to close missing quotes for attributes. See [lsp4xml#137](https://github.com/angelozerr/lsp4xml/issues/137).
* Hover for attribute value documentation from XSD's. See [lsp4xml#12](https://github.com/angelozerr/lsp4xml/issues/12).
* Autocompletion for `xsi:nil` values. See [lsp4xml#247](https://github.com/angelozerr/lsp4xml/issues/247).

### Bug Fixes

* `textDocument/publishDiagnostics` failed with message: Illegal argument: line must be non-negative. See [lsp4xml#157](https://github.com/angelozerr/lsp4xml/pull/157).
* XSI completion item messages were incorrect. See [lsp4xml#296](https://github.com/angelozerr/lsp4xml/issues/296).
* Removed trailing whitespace from normalized strings on format. See [lsp4xml#300](https://github.com/angelozerr/lsp4xml/pull/300).
* Formatting an attribute without value loses data. See [lsp4xml#294](https://github.com/angelozerr/lsp4xml/issues/294).
* Fixed error range of cvc-type.3.1.2. See [lsp4xml#318](https://github.com/angelozerr/lsp4xml/issues/318).
* Fixed error range of ETagUnterminated. See [lsp4xml#317](https://github.com/angelozerr/lsp4xml/issues/317).
* Fixed error range of cvc-elt.3.2.1. See [lsp4xml#321](https://github.com/angelozerr/lsp4xml/issues/321).
* Multiple `'insert required attribute'` code actions shown when multiple attributes are missing. See [lsp4xml#209](https://github.com/angelozerr/lsp4xml/issues/209).
* Self closing tag causes NPE in `cvc_complex_type_2_1CodeAction.doCodeAction`. See [lsp4xml#339](https://github.com/angelozerr/lsp4xml/issues/339).
* Formatting removes xml-stylesheet processing instruction attributes. See [#115](https://github.com/redhat-developer/vscode-xml/issues/115).
* Prevent rejected Promise during tag autoclose call. See [#117](https://github.com/redhat-developer/vscode-xml/issues/117).

## [0.4.0](https://github.com/redhat-developer/vscode-xml/milestone/4?closed=1) (March 07, 2019)

### Enhancements

* Modified schema validation messages. See [#91](https://github.com/redhat-developer/vscode-xml/issues/91).
* Preference `xml.format.quotations` to set single vs double quotes for attribute values on format. See [lsp4xml#263](https://github.com/angelozerr/lsp4xml/issues/263).
* Preference `xml.format.preserveEmptyContent` to preserve a whitespace value in an element's content. See [#96](https://github.com/redhat-developer/vscode-xml/issues/96).
* Compatibility with OSGi and p2. See [lsp4xml#288](https://github.com/angelozerr/lsp4xml/issues/288).

### Bug Fixes

* Fixed memory leak of file handles. See [#108](https://github.com/redhat-developer/vscode-xml/issues/108).
* XSI completion item messages were incorrect. See [lsp4xml#296](https://github.com/angelozerr/lsp4xml/issues/296).
* Removed trailing whitespace from normalized strings on format. See [lsp4xml#300](https://github.com/angelozerr/lsp4xml/pull/300).
* Format of attribute without value loses data. See [lsp4xml#294](https://github.com/angelozerr/lsp4xml/issues/294).

## [0.3.0](https://github.com/redhat-developer/vscode-xml/milestone/3?closed=1) (January 28, 2019)

### Enhancements

* Added ability to format DTD/DOCTYPE content. See [lsp4xml#268](https://github.com/angelozerr/lsp4xml/issues/268).
* Added outline for DTD elements. See [lsp4xml#226](https://github.com/angelozerr/lsp4xml/issues/226).
* XML completion based on internal DTD. See [lsp4xml#251](https://github.com/angelozerr/lsp4xml/issues/251).
* Add `xml.validation.noGrammar` preference, to indicate document won't be validated. See [#89](https://github.com/redhat-developer/vscode-xml/issues/89).
* Provide automatic completion/validation in catalog files. See [#204](https://github.com/redhat-developer/vscode-xml/issues/204).
* Hover for XSI attributes. See [lsp4xml#164](https://github.com/angelozerr/lsp4xml/issues/164).
* Show attribute value completion based on XML Schema/DTD. See [lsp4xml#242](https://github.com/angelozerr/lsp4xml/issues/242).
* Added `xml.format.spaceBeforeEmptyCloseTag` preference to insert whitespace before closing empty end-tag. See [#84](https://github.com/redhat-developer/vscode-xml/issues/84).
* Completion for XSI attributes. See [lsp4xml#163](https://github.com/angelozerr/lsp4xml/issues/163).
* Changing the content of catalog.xml refreshes the catalogs and triggers validation. See [lsp4xml#212](https://github.com/angelozerr/lsp4xml/issues/212).
* Added preference to enable/disable validation `xml.validation.enabled` and `xml.validation.schema`. See [#100](https://github.com/redhat-developer/vscode-xml/pull/100).
* XML completion based on external DTD. See [lsp4xml#106](https://github.com/angelozerr/lsp4xml/issues/106).
* Completion for DTD <!ELEMENT, <!ATTRIBUTE, ... . See [lsp4xml#232](https://github.com/angelozerr/lsp4xml/issues/232).

### Bug Fixes

* Formatting unclosed tag would be in wrong location. See [lsp4xml#269](https://github.com/angelozerr/lsp4xml/issues/269).
* Infinite loop when `<` was typed into an empty DTD file. See [lsp4xml#266](https://github.com/angelozerr/lsp4xml/issues/266).
* Formatting malformed xml removed content. See [#227](https://github.com/redhat-developer/vscode-xml/issues/227).
* Misplace diagnostic for cvc-elt.3.1. See [#241](https://github.com/redhat-developer/vscode-xml/issues/241).
* Adjust range for DTD validation errors. See [#88](https://github.com/redhat-developer/vscode-xml/issues/88).
* XML Schema completion prefix did not work in some cases. See [lsp4xml#214](https://github.com/angelozerr/lsp4xml/issues/214).
* Problems with npm run build-server on Windows. See [#86](https://github.com/redhat-developer/vscode-xml/issues/86).
* XML catalog support apparently not working. See [#78](https://github.com/redhat-developer/vscode-xml/issues/78).
* Formatting removes DOCTYPE's public declaration. See [lsp4xml#250](https://github.com/angelozerr/lsp4xml/issues/250).
* Adjust range error for internal DTD declaration. See [lsp4xml#225](https://github.com/angelozerr/lsp4xml/issues/225).
* Don't add sibling element when completion items is filled with grammar. See [lsp4xml#211](https://github.com/angelozerr/lsp4xml/issues/211).
* Validation needs additional `<uri>` catalog entry. See [lsp4xml#217](https://github.com/angelozerr/lsp4xml/issues/217).
* Support rootUri for XML catalog configuration. See [lsp4xml#206](https://github.com/angelozerr/lsp4xml/issues/206).
* CacheResourcesManager keeps trying to download unavailable resources. See [lsp4xml#201](https://github.com/angelozerr/lsp4xml/issues/201).



## 0.2.0 (November 8, 2018)

### Enhancements

* Prolog completion on first line, by typing: ```<?xml...``` . See [#85](https://github.com/angelozerr/lsp4xml/issues/85).
* Documentation on hover for schema defined attributes. See [#146](https://github.com/angelozerr/lsp4xml/issues/146).
* Faster schema loading. See [#159](https://github.com/angelozerr/lsp4xml/issues/159).
* Autocompletion for XSD's. See [#111](https://github.com/angelozerr/lsp4xml/issues/111).
* Expose server VM arguments in preferences (can configure proxy). See [#169](https://github.com/angelozerr/lsp4xml/issues/169).
* Auto closing tags preference handled with conflicting preference. See [#62](https://github.com/redhat-developer/vscode-xml/pull/62).
* Auto indentation when hitting enter inside an element. See [#52](https://github.com/redhat-developer/vscode-xml/issues/52).
* Document Link support added. See [#56](https://github.com/angelozerr/lsp4xml/issues/56).
* Support for XSL. See [#189](https://github.com/angelozerr/lsp4xml/issues/189).
* Support for completion requests from empty character. See [#112](https://github.com/angelozerr/lsp4xml/issues/112).

### Bug Fixes

* Formatting splitAttributes indentation fix. See [#59](https://github.com/redhat-developer/vscode-xml/issues/59).
* XML content fully preserved on format xml.format.joinContentLines. See [#152](https://github.com/angelozerr/lsp4xml/issues/152).
* Node completion was not working in nested elements. See [#66](https://github.com/redhat-developer/vscode-xml/issues/66).
* End tag completion on empty character. See [#23](https://github.com/redhat-developer/vscode-xml/issues/23).
* Formatting was removing DTD content. See [#198](https://github.com/angelozerr/lsp4xml/issues/198).
* Code action to insert attribute snippet was incorrect. See [#185](https://github.com/angelozerr/lsp4xml/issues/185).
* Completion for XSD was cached too aggressively. See [#194](https://github.com/angelozerr/lsp4xml/issues/194).
* Hover doesnt work when xs:annotation is declared in type. See [#182](https://github.com/angelozerr/lsp4xml/issues/182).
* Incomplete autocompletion for xsl documents. See [#165](https://github.com/angelozerr/lsp4xml/issues/165).
* Validation of non-empty nodes required to be empty shows misplaced diagnostics. See [#147](https://github.com/angelozerr/lsp4xml/issues/147).
* Validation of empty required node shows misplaced diagnostics. See [#145](https://github.com/angelozerr/lsp4xml/issues/145).
* File association should support relative path for systemId. See [#142](https://github.com/angelozerr/lsp4xml/issues/142).
* Code completion is sometimes "one off". See [#80](https://github.com/redhat-developer/vscode-xml/issues/80).
* DTD validation problems not refreshing correctly. See [#79](https://github.com/redhat-developer/vscode-xml/issues/79).
* No validation when referencing a schema in the same directory. See [#144](https://github.com/angelozerr/lsp4xml/issues/144)
