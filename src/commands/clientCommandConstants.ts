/**
 * VScode client commands.
 */

/**
   * Show XML references
   */
export const SHOW_REFERENCES = 'xml.show.references';

/**
 * Show editor references
 */
export const EDITOR_SHOW_REFERENCES = 'editor.action.showReferences';

/**
 * Reload VS Code window
 */
export const RELOAD_WINDOW = 'workbench.action.reloadWindow';

/**
 * Open settings command
 *
 * A `settingId: string` parameter can be optionally provided
 */
export const OPEN_SETTINGS = 'xml.open.settings';

/**
* Open settings command
*
* A `settingId: string` parameter can be optionally provided
*/
export const OPEN_URI = 'xml.open.uri';

/**
 * Render markdown string to html string
 */
export const MARKDOWN_API_RENDER = 'markdown.api.render';

export const OPEN_DOCS = 'xml.open.docs';

/**
 * Commands to revalidate files with an LSP command on the XML Language Server
 */
export const VALIDATE_CURRENT_FILE = 'xml.validation.current.file';

export const VALIDATE_ALL_FILES = 'xml.validation.all.files';

export const OPEN_DOCS_HOME = 'xml.open.docs.home';

/**
 * VSCode client commands to open the binding wizard to bind a XML to a grammar/schema.
 */
export const OPEN_BINDING_WIZARD = 'xml.open.binding.wizard';

/**
 * VSCode client command to open the grammar/schema binding wizard from command menu.
 */
export const COMMAND_PALETTE_BINDING_WIZARD = 'xml.command.bind.grammar';

/**
 * Client command to execute an XML command on XML Language Server side.
 */
export const EXECUTE_WORKSPACE_COMMAND = 'xml.workspace.executeCommand';

/**
 * Command to restart connection to language server.
 */
 export const RESTART_LANGUAGE_SERVER = 'xml.restart.language.server';

/**
 * Command to wrap element.
 */
 export const REFACTOR_SURROUND_WITH_TAGS = 'xml.refactor.surround.with.tags';

 export const REFACTOR_SURROUND_WITH_COMMENTS = 'xml.refactor.surround.with.comments';

 export const REFACTOR_SURROUND_WITH_CDATA = 'xml.refactor.surround.with.cdata';

 export const REFACTOR_SURROUND_WITH_IGNORE_FORMATTING = 'xml.refactor.surround.with.ignoreFormatting';

/**
 * Command to minify XML document.
 */
 export const MINIFY_DOCUMENT = 'xml.minify';

/**
 * Command to copy the XPath of the node at the cursor.
 */
export const COPY_XPATH = 'xml.xpath.copy';

/**
 * VSCode client command to generate XML from a grammar file.
 */
export const GENERATE_XML_FROM_GRAMMAR = 'xml.generate.fromGrammar';

/**
 * VSCode client command to generate a grammar (XSD, DTD, RelaxNG) from an XML file.
 */
export const GENERATE_GRAMMAR_FROM_XML = 'xml.generate.grammarFromXml';

/**
 * VSCode client command to find all workspace XML files that reference a grammar file.
 * Available from the Explorer context menu and editor context menu on grammar files
 * when the workspace index is enabled.
 */
export const GRAMMAR_FIND_REFERENCES = 'xml.grammar.findReferences';
