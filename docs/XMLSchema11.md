# XML Schema 1.1

[vscode-xml](https://github.com/redhat-developer/vscode-xml) supports both XML Schema 1.0 and [XML Schema 1.1](https://www.w3.org/TR/xmlschema11-1/), for the validation of the XML Schemas and of the XML documents bound to them.

XML Schema 1.1 adds, among other things:

 * assertions (`xs:assert`, `xs:assertion`): XPath 2.0 conditions that an element or a value must satisfy.
 * type alternatives (`xs:alternative`): the type of an element chosen from the values of its attributes.
 * `xs:all` groups whose elements can occur more than once.
 * open content (`xs:openContent`, `xs:defaultOpenContent`) and `xs:override`.

By default an XML Schema is processed with XML Schema 1.0, unless it declares that it needs XML Schema 1.1.

## Activating XML Schema 1.1

You can activate XML Schema 1.1:

 * [in the XML Schema](#vcminversion), with `vc:minVersion`.
 * [in the settings](#xmlvalidationschemaversion), with `xml.validation.schema.version`.

### vc:minVersion

Declare `vc:minVersion="1.1"` in the root element of the XML Schema:

```xml
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"
    xmlns:vc="http://www.w3.org/2007/XMLSchema-versioning"
    vc:minVersion="1.1">
  ...
</xs:schema>
```

`vc:minVersion` is the attribute that the XML Schema 1.1 specification defines to tell which version an XML Schema needs.
With it, the XML Schema and the XML documents bound to it are processed with XML Schema 1.1.

For an XML document, the declaration is read from the XML Schemas that are local files, and from the remote ones that are already in the [cache](Preferences.md#server-cache-path).

### xml.validation.schema.version

The `xml.validation.schema.version` setting tells which version of XML Schema is used. It can be configured with 3 values:

 * `auto`: use XML Schema 1.1 for the XML Schemas whose root element declares `vc:minVersion="1.1"` (or a higher version), and XML Schema 1.0 for the others. This is the default.
 * `1.0`: always use XML Schema 1.0.
 * `1.1`: always use XML Schema 1.1.

For example, to process with XML Schema 1.1 the XML Schemas that don't declare `vc:minVersion`:

```json
"xml.validation.schema.version": "1.1"
```

Like the other validation settings, it can be [overridden per folder and per language](Validation.md#per-folder-and-per-language-validation-settings).

## Demo

### Assertions

Create the XSD `range.xsd` file, which requires that `min` isn't greater than `max`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"
    xmlns:vc="http://www.w3.org/2007/XMLSchema-versioning"
    vc:minVersion="1.1">
  <xs:element name="range">
    <xs:complexType>
      <xs:attribute name="min" type="xs:int" use="required" />
      <xs:attribute name="max" type="xs:int" use="required" />
      <xs:assert test="@min le @max" />
    </xs:complexType>
  </xs:element>
</xs:schema>
```

Create the XML `range.xml` file (in the same folder as range.xsd):

```xml
<range xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:noNamespaceSchemaLocation="range.xsd"
    min="10" max="5" />
```

The `range` element is highlighted with the `cvc-assertion` error, because the assertion fails:

![Assertion Error](images/XMLSchema11/AssertionError.png)

### Quick fix for XML Schemas that don't declare the version

Remove `xmlns:vc` and `vc:minVersion` from `range.xsd`: the XML Schema is now processed with XML Schema 1.0, which doesn't know `xs:assert`, so the element is reported as an error.

Since `xs:assert` belongs to XML Schema 1.1, the error comes with the `Use XML Schema 1.1 (vc:minVersion="1.1")` Quick Fix (code action), which declares `vc:minVersion="1.1"` in the root element:

![Use XML Schema 1.1 Quick Fix](images/XMLSchema11/UseXMLSchema11QuickFix.gif)

The Quick Fix isn't available when `xml.validation.schema.version` is `1.0`.

## xml.validation.schema.fullXPathForTypeAlternatives

XML Schema 1.1 allows only a subset of XPath 2.0 in the `test` of the type alternatives (`xs:alternative`): for example, it allows comparisons like `@kind eq 'circle'`, but not function calls like `starts-with(@kind, 'c')`.

Set `xml.validation.schema.fullXPathForTypeAlternatives` to `true` to allow the full XPath 2.0 language. Default is `false`.

For example, with this XSD `shape.xsd` file:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"
    xmlns:vc="http://www.w3.org/2007/XMLSchema-versioning"
    vc:minVersion="1.1">
  <xs:element name="shape" type="shape">
    <xs:alternative test="starts-with(@kind, 'c')" type="circle" />
  </xs:element>
  <xs:complexType name="shape">
    <xs:attribute name="kind" type="xs:string" use="required" />
  </xs:complexType>
  <xs:complexType name="circle">
    <xs:complexContent>
      <xs:extension base="shape">
        <xs:attribute name="radius" type="xs:decimal" use="required" />
      </xs:extension>
    </xs:complexContent>
  </xs:complexType>
</xs:schema>
```

 * with `false`, the XML Schema gets the `c-cta-xpath` error, because of the function call.
 * with `true`, the XML Schema is valid, and a `shape` element whose `kind` starts with `c` must have the `radius` attribute.

The full XPath 2.0 language requires more resources, since every test is evaluated by a full XPath 2.0 engine.
