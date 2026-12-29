# KUBREX

Sitio web de KUBREX construido con Next.js App Router y React. La página se
renderiza en el servidor para ofrecer una carga rápida y contenido indexable.

## Requisitos

- Node.js 20.9 o superior
- npm

## Desarrollo

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

El CRM del equipo está en `/crm`: ver [crm/README.md](crm/README.md).

## Producción

```bash
npm run build
npm start
```

La página y el layout están en `app/`, los estilos globales en
`app/globals.css` y los recursos estáticos en `public/`.
