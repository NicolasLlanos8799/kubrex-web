// Datos estructurados (schema.org) para buscadores. Todo sale de información que ya está en la web.
import { aplicadores } from "../app/data/aplicadores";
import { siteUrl } from "./site";

const orgId = `${siteUrl}/#organizacion`;
const abs = (src) => new URL(src, siteUrl).href;

const direccion = (p) => ({
  "@type": "PostalAddress",
  streetAddress: p.direccion,
  addressLocality: p.ciudad,
  addressRegion: p.provincia,
  addressCountry: "AR",
});

const [central] = aplicadores;

export const empresa = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": orgId,
      name: "KUBREX",
      url: siteUrl,
      logo: abs("/icon.png"),
      image: abs("/opengraph-image.png"),
      email: "info@kubrex.com.ar",
      telephone: `+${central.whatsapp}`,
      address: direccion(central),
      // solo Franck tiene coordenadas exactas; el resto está a nivel ciudad
      geo: { "@type": "GeoCoordinates", latitude: central.coords[0], longitude: central.coords[1] },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      },
      areaServed: { "@type": "Country", name: "Argentina" },
      sameAs: ["https://www.instagram.com/kubrex.oficial/"],
    },
    { "@type": "WebSite", "@id": `${siteUrl}/#sitio`, url: siteUrl, name: "KUBREX", inLanguage: "es-AR", publisher: { "@id": orgId } },
  ],
};

export const puntos = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: aplicadores.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/aplicadores#${p.id}`,
      name: p.nombre,
      url: `${siteUrl}/aplicadores`,
      image: abs("/opengraph-image.png"),
      telephone: `+${p.whatsapp}`,
      address: direccion(p),
    },
  })),
};

// [["Trabajos realizados", "/trabajos"], …] -> migas de pan
export const migas = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["KUBREX", "/"], ...items].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: abs(path),
  })),
});
