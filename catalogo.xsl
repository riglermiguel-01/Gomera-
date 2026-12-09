<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" omit-xml-declaration="yes"/>
  <xsl:template match="/">
    <div class="product-grid">
      <xsl:for-each select="catalogo/producto">
        <xsl:variable name="tone">
          <xsl:choose>
            <xsl:when test="categoria = 'SUV'">visual-two</xsl:when>
            <xsl:when test="categoria = 'Furgoneta'">visual-four</xsl:when>
            <xsl:otherwise>visual-one</xsl:otherwise>
          </xsl:choose>
        </xsl:variable>
        <article class="product-card">
          <div aria-hidden="true">
            <xsl:attribute name="class">product-visual <xsl:value-of select="$tone"/></xsl:attribute>
            <span class="product-tag"><xsl:value-of select="categoria"/></span>
            <span class="product-wheel"><i></i></span>
          </div>
          <div class="product-info">
            <p class="product-brand"><xsl:value-of select="marca"/> · <xsl:value-of select="temporada"/></p>
            <h3><xsl:value-of select="nombre"/></h3>
            <p class="product-size"><xsl:value-of select="medida"/> · <xsl:value-of select="indice"/></p>
            <p class="product-description"><xsl:value-of select="descripcion"/></p>
            <div class="product-bottom">
              <span>Desde <strong>€ <xsl:value-of select="format-number(precio, '0.##')"/></strong></span>
              <a href="contact.html">
                <xsl:attribute name="aria-label">Consultar por <xsl:value-of select="nombre"/></xsl:attribute>
                Consultar <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </article>
      </xsl:for-each>
    </div>
  </xsl:template>
</xsl:stylesheet>
