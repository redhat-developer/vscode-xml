import * as ClientCommandConstants from "./clientCommandConstants";

/**
 * XML Language Server commands.
 */

/**
 * Auto close tags
 */
export const AUTO_CLOSE_TAGS = 'xml.completion.autoCloseTags';

/**
 * Auto create quotes after attribute =
 */
export const AUTO_CREATE_QUOTES = 'xml.completion.autoCreateQuotes';

/**
 * Commands to revalidate files with an LSP command on the XML Language Server
 */
export const VALIDATE_CURRENT_FILE = ClientCommandConstants.VALIDATE_CURRENT_FILE;

export const VALIDATE_ALL_FILES = ClientCommandConstants.VALIDATE_ALL_FILES;

/**
 * Command to associate a grammar in a XML document
 */
export const ASSOCIATE_GRAMMAR_INSERT = "xml.associate.grammar.insert";

/**
 * Command to check if the current XML document is bound to a grammar
 */
export const CHECK_BOUND_GRAMMAR = "xml.check.bound.grammar";

/**
 * Command to check if a given file pattern matches any file on the workspace
 */
export const CHECK_FILE_PATTERN = "xml.check.file.pattern";

/**
 * Command to surround with tags, comments, cdata
 */
 export const REFACTOR_SURROUND_WITH = "xml.refactor.surround.with";

/**
 * Command to minify XML document
 */
 export const MINIFY_DOCUMENT = "xml.minify.document";

/**
 * Command to get the XPaths of the node at a given position
 */
export const GET_XPATHS = "xml.xpath.getXPaths";

/**
 * Command to list root elements from a grammar
 */
export const LIST_ROOT_ELEMENTS = "xml.grammar.listRootElements";

/**
 * Command to generate XML from a grammar and root element
 */
export const GENERATE_XML = "xml.grammar.generate";

/**
 * Command to generate a grammar (XSD, DTD, RelaxNG) from an XML document
 */
export const GENERATE_GRAMMAR_FROM_XML = "xml.grammar.generateFromXml";

/**
 * Command to list all bindable catalog entries
 */
export const LIST_BINDABLE_CATALOG_ENTRIES = "xml.catalog.entries.bindable";

/**
 * Command to add an entry to a catalog file
 */
export const ADD_CATALOG_ENTRY = "xml.catalog.entry.add";

/**
 * Command to create a new catalog file
 */
export const CREATE_CATALOG = "xml.catalog.create";