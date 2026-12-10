/*
 * Datos centrales del sitio para SEO (metadatos, sitemap, datos estructurados).
 * El dominio de producción es kubrex.com.ar. Se puede sobreescribir con
 * NEXT_PUBLIC_SITE_URL (por ejemplo en previews), pero nunca con la URL *.vercel.app.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://kubrex.com.ar").replace(/\/$/, "");

export const business = {
  name: "KUBREX",
  legalDescription:
    "Aplicación de recubrimientos de poliurea de alta resistencia (sistema Rhino Linings) para cajas de camionetas, camiones, hidrogrúas, maquinaria agrícola, techos e impermeabilización.",
  telephone: "+5493424639391",
  email: "info@kubrex.com.ar",
  instagram: "https://www.instagram.com/kubrex.oficial/",
  address: {
    streetAddress: "San Martín 3831",
    addressLocality: "Franck",
    addressRegion: "Santa Fe",
    postalCode: "3017",
    addressCountry: "AR",
  },
  geo: { latitude: -31.5715437, longitude: -60.9343338 },
};

export const absoluteUrl = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
