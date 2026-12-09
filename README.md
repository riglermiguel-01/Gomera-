# Gomera Neumáticos

Sitio estático adaptable para un taller de neumáticos: inicio, nosotros, catálogo y contacto. Incluye datos XML, esquema XSD y transformación XSLT del catálogo.

## Abrir el sitio

Para que el navegador permita cargar `datos.xml` y `catalogo.xsl`, sirve esta carpeta por HTTP en lugar de abrir los HTML directamente como `file://`.

Desde esta carpeta, si tienes Python instalado, ejecuta:

```powershell
python -m http.server 8000
```

Después abre <http://localhost:8000/>. En Windows también puedes usar este servidor local de PowerShell si no tienes Python:

```powershell
$root = [System.IO.Path]::GetFullPath((Get-Location).Path).TrimEnd('\') + '\'
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add('http://localhost:8000/')
$listener.Start()
Write-Host 'Abre http://localhost:8000/; pulsa Ctrl+C para detener el servidor.'
while ($listener.IsListening) {
  $context = $listener.GetContext()
  $relativePath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart('/'))
  if ([string]::IsNullOrWhiteSpace($relativePath)) { $relativePath = 'index.html' }
  $file = [System.IO.Path]::GetFullPath((Join-Path $root $relativePath))
  if ($file.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase) -and (Test-Path -LiteralPath $file -PathType Leaf)) {
    $context.Response.ContentType = switch ([System.IO.Path]::GetExtension($file).ToLowerInvariant()) {
      '.html' { 'text/html; charset=utf-8' }
      '.css'  { 'text/css; charset=utf-8' }
      '.js'   { 'application/javascript; charset=utf-8' }
      '.xml'  { 'application/xml; charset=utf-8' }
      '.xsl'  { 'application/xml; charset=utf-8' }
      '.xsd'  { 'application/xml; charset=utf-8' }
      default { 'application/octet-stream' }
    }
    $bytes = [System.IO.File]::ReadAllBytes($file)
    $context.Response.StatusCode = 200
  } else {
    $context.Response.StatusCode = 404
    $context.Response.ContentType = 'text/plain; charset=utf-8'
    $bytes = [System.Text.Encoding]::UTF8.GetBytes('Not Found')
  }
  $context.Response.ContentLength64 = $bytes.Length
  $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
  $context.Response.Close()
}
```

El catálogo se transforma en el navegador con XSLT. Si se abre sin servidor, las páginas siguen disponibles y el catálogo muestra su contenido HTML de respaldo.

## Datos de ejemplo

Los neumáticos y precios de `datos.xml` son ilustrativos, no representan stock ni tarifas confirmadas. Sustitúyelos por información real antes de publicar. El formulario valida los campos en el navegador, pero no transmite ni almacena datos; se necesita un servicio de backend para recibir consultas.

El catálogo declara `catalogo.xsd` como esquema de validación. Valida el XML con un procesador compatible con XML Schema antes de actualizar la publicación.
