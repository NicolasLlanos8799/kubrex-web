/** @type {import('next').NextConfig} */
export default {
  outputFileTracingIncludes: { "/crm": ["./crm/index.html"] },
  async redirects() {
    return [
      { source: "/admin", destination: "/crm", permanent: false },
      // dirección del sitio anterior (kubrex.com.ar), para no perder su posicionamiento
      { source: "/mapa-de-aplicadores", destination: "/aplicadores", permanent: true },
    ];
  },
  // imágenes y videos: el navegador los guarda un día en vez de revalidarlos en cada visita
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};
