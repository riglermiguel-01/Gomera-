"use strict";

async function renderXmlCatalog() {
  const output = document.getElementById("catalog-output");
  const status = document.getElementById("catalog-status");
  const count = document.getElementById("catalog-count");
  if (!output || !status || !count) return;

  if (window.location.protocol === "file:") {
    status.textContent = "Se muestra el catálogo de respaldo. Para cargar los datos XML y XSLT, abre el sitio desde un servidor web local (instrucciones en README.md).";
    return;
  }

  try {
    if (!("XSLTProcessor" in window)) {
      throw new Error("Este navegador no tiene soporte para XSLT.");
    }

    const [xmlResponse, xslResponse] = await Promise.all([
      fetch("datos.xml"),
      fetch("catalogo.xsl")
    ]);
    if (!xmlResponse.ok || !xslResponse.ok) {
      throw new Error("No se pudieron cargar los archivos XML y XSLT.");
    }

    const parser = new DOMParser();
    const [xmlText, xslText] = await Promise.all([
      xmlResponse.text(),
      xslResponse.text()
    ]);
    const xml = parser.parseFromString(xmlText, "application/xml");
    const xsl = parser.parseFromString(xslText, "application/xml");
    if (xml.querySelector("parsererror") || xsl.querySelector("parsererror")) {
      throw new Error("Hay un error de formato en el catálogo XML o XSLT.");
    }

    const processor = new XSLTProcessor();
    processor.importStylesheet(xsl);
    const fragment = processor.transformToFragment(xml, document);
    const products = fragment.querySelectorAll(".product-card").length;
    if (products === 0) {
      throw new Error("La transformación no generó productos.");
    }

    output.replaceChildren(fragment);
    count.textContent = `${products} opciones`;
    status.textContent = "Catálogo cargado desde datos.xml mediante catalogo.xsl. Precios orientativos; confirma disponibilidad.";
  } catch (error) {
    console.error("No se pudo actualizar el catálogo XML/XSLT:", error);
    status.textContent = "No se pudo actualizar el catálogo XML/XSLT; se muestra la selección de respaldo. Comprueba los archivos y vuelve a cargar la página.";
  }
}

renderXmlCatalog();
