# XSLT Features

## Source Document Association

XPath expressions in XSLT stylesheets (`select`, `test`, `match`, etc.) gain completion, hover documentation, and go-to-definition when the language server knows which XML document the stylesheet transforms.

The source document can be declared in three ways.

---

### 1. Via `xml.xslt.sourceDocuments` setting (recommended)

Add an entry to your VS Code settings mapping an XSLT file glob pattern to its source XML document:

```json
"xml.xslt.sourceDocuments": [
  { "pattern": "**/order.xsl", "xml": "order.xml" }
]
```

**Given `order.xsl`:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="2.0">

  <xsl:template match="order">
    <xsl:value-of select="cust|omer/name"/>
  </xsl:template>

</xsl:stylesheet>
```

**Given `order.xml`:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<order>
  <customer>
    <name>Alice</name>
    <address>123 Main St</address>
  </customer>
  <item>Widget</item>
</order>
```

With the association in place, completion at `|` proposes `customer`, `item`, and other elements available at that XPath step. Hover shows the element's type documentation, and go-to-definition navigates to the element declaration.

#### CodeLens

When a source document is configured via settings, three CodeLens actions appear above the `xsl:stylesheet` opening tag:

| Lens | Action |
|---|---|
| **$(file) Source: order.xml** | Opens the associated source XML file |
| **$(pencil) Update source** | Opens the source document picker to change the association |
| **$(x) Remove source** | Removes the `xml.xslt.sourceDocuments` entry for this stylesheet |

---

### 2. Via `<?xml-stylesheet?>` processing instruction

If the source XML file already references the stylesheet via a processing instruction, the association is detected automatically:

**`order.xml`:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="order.xsl"?>
<order>
  <customer>
    <name>Alice</name>
  </customer>
</order>
```

> **Requires Workspace Index.** Automatic PI detection works only when `xml.workspaceIndex.enabled` is set to `true`. See [Workspace Index](../WorkspaceIndex.md) for details.

#### CodeLens

When the source is detected via `<?xml-stylesheet?>`, one read-only CodeLens appears:

| Lens | Action |
|---|---|
| **$(file) Source: xml-stylesheet** | Opens the detected source XML file |

No Update or Remove actions are shown because the association is declared in the XML file, not in settings.

---

### 3. Via `xsl:import` / `xsl:include` with an associated XSD

When an XSLT stylesheet imports or includes another stylesheet that is itself associated with an XSD grammar, XPath context can be derived from that XSD directly.

**Given `order.xsl`** importing a base stylesheet bound to `order-schema.xsd`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="2.0">
  <xsl:import href="base.xsl"/>

  <xsl:template match="order">
    <xsl:value-of select="cust|omer/name"/>
  </xsl:template>

</xsl:stylesheet>
```

**Given `order-schema.xsd`:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">
  <xs:element name="order">
    <xs:complexType>
      <xs:sequence>
        <xs:element name="customer">
          <xs:complexType>
            <xs:sequence>
              <xs:element name="name" type="xs:string"/>
              <xs:element name="address" type="xs:string"/>
            </xs:sequence>
          </xs:complexType>
        </xs:element>
        <xs:element name="item" type="xs:string" maxOccurs="unbounded"/>
      </xs:sequence>
    </xs:complexType>
  </xs:element>
</xs:schema>
```

#### CodeLens

| Lens | Action |
|---|---|
| **$(file) Source: order-schema.xsd** | Opens the XSD file used as XPath context |

---

### No source configured

When no source document is found, one CodeLens action appears:

| Lens | Action |
|---|---|
| **$(link) Select source XML document...** | Opens the file picker to associate a source XML file via settings |

---

## XPath Context Resolution

### Source XML without an associated XSD

When the source XML file has no grammar binding, the XML document structure is used directly as the XPath context. Completion proposes element and attribute names as they appear in the XML file.

**`order.xml`** (no XSD):
```xml
<order>
  <customer>
    <name>Alice</name>
  </customer>
</order>
```

Completion for `select="cust|"` proposes `customer` derived from the XML content.

### Source XML with an associated XSD

When the source XML file is associated with an XSD (via a schema location attribute, catalog, or `xml.fileAssociations` setting), the **XSD is used as the XPath context instead of the XML source**. This gives richer type-aware completions and hover, including documentation from the schema annotations.

**`order.xml`** (associated with `order-schema.xsd`):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<order xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
       xsi:noNamespaceSchemaLocation="order-schema.xsd">
  <customer>
    <name>Alice</name>
  </customer>
</order>
```

Completion and hover are now driven by `order-schema.xsd`, not by the XML content, so type constraints and annotations are reflected in the language features.
