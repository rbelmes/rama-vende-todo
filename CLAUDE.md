# Página "Rama vende todo" (fase 2)

Venta por mudanza de Rama (Boedo, CABA → San Sebastián). Fecha límite: fines de enero 2027.
Publicada como artefacto: https://claude.ai/artifact/Bv3sYNqCePWsxLRsY7Yf1y (slug 58639372-cef4-4dcc-b6fc-3b78146638a8, arranca privado).

## Estructura
- `index.html` – portada (título, texto de Rama, ilustración SVG, botón al catálogo), "cómo comprar", catálogo con filtros, pie con WhatsApp, visor de fotos. CSS y JS inline, sin librerías (solo Google Font Archivo).
- `productos.js` – ÚNICA fuente de datos: `window.PRODUCTOS = [...]`. Campos documentados arriba del archivo (id, nombre, art el/la, wa, cat, precio, estado Disponible|Reservado|Vendido, desc, ojo, medidas, fotos[{src,nota}]).
- `fotos/` – JPG reducidos a 1100 px (q72). Nombre `<id>-<n>.jpg`. Originales en /mnt/project-files/uploads/hearth/.

## Reglas
- Precios = /channel_private/precios.md (aprobados, sin recargo de regateo).
- WhatsApp 5491160103212. "Lo quiero": "Hola! Me interesa el/la [wa] de la venta por mudanza". "Hacé tu oferta": "Hola! Te ofrezco $___ por el/la [wa]".
- "🚨 Alerta de regateo" en todo lo no vendido. Vendidos van al final, en gris y sin botones.
- Daños siempre aclarados en `ojo`.

## Probar local
`cd pagina-venta && python3 -m http.server 8000` → http://localhost:8000

## Actualizar el artefacto
Editar `productos.js` (o fotos) y republicar con publish_files (slug arriba, patch: solo los archivos cambiados).
