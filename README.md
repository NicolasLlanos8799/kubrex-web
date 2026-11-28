# Kubrex web

Sitio oficial de Kubrex, aplicadores oficiales Rhino Linings (poliurea en caliente para camionetas, techos y maquinaria agrícola).

Sitio estático: HTML, CSS y JavaScript sin dependencias ni paso de compilación.

## Estructura

- `index.html`: página completa
- `css/styles.css`: estilos y animaciones
- `js/main.js`: loader, animaciones al scroll, partículas y cursor
- `assets/`: logo y logotipo de la marca
- `assets/img/`: fotos reales tomadas de www.kubrex.com.ar (WebP)
- `docs/`: notas de diseño

## Probar en local

    python3 -m http.server 8000

y abrir http://localhost:8000

## Publicar

Se sube la carpeta tal cual a cualquier hosting estático (Vercel, Netlify, Hostinger, GitHub Pages).

## Pendiente

- Fotos nuevas en alta resolución para Hilux y Máquinas agrícolas (la web actual solo tiene 360 y 480 px).
- Video real para el loader (ver `docs/loader-video.md`).
- Confirmar teléfono de WhatsApp, mail y horarios con el cliente.
