import "./globals.css";
import JsonLd from "./components/JsonLd";
import { absoluteUrl, business, siteUrl } from "./lib/site";

const defaultTitle = "KUBREX | Recubrimientos de poliurea en Franck, Santa Fe";
const defaultDescription =
  "Recubrimientos de poliurea de alta resistencia (Rhino Linings) para cajas de camionetas, camiones, hidrogrúas, maquinaria agrícola y techos. Aplicación profesional en Franck, Santa Fe, con envíos a todo el país.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: defaultTitle, template: "%s | KUBREX" },
  description: defaultDescription,
  applicationName: "KUBREX",
  keywords: [
    "poliurea",
    "recubrimiento de poliurea",
    "Rhino Linings",
    "protección de caja de camioneta",
    "bedliner",
    "impermeabilización de techos",
    "recubrimiento antidesgaste",
    "poliurea Santa Fe",
    "poliurea Franck",
    "recubrimiento maquinaria agrícola",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "KUBREX",
    url: "/",
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  // Cuando tengas el código de Google Search Console, pegalo acá:
  // verification: { google: "CODIGO_DE_VERIFICACION" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "KUBREX",
      inLanguage: "es-AR",
      publisher: { "@id": `${siteUrl}/#negocio` },
    },
    {
      "@type": ["LocalBusiness", "AutomotiveBusiness"],
      "@id": `${siteUrl}/#negocio`,
      name: business.name,
      url: siteUrl,
      description: business.legalDescription,
      image: absoluteUrl("/opengraph-image.png"),
      logo: absoluteUrl("/icon.png"),
      telephone: business.telephone,
      email: business.email,
      address: { "@type": "PostalAddress", ...business.address },
      geo: { "@type": "GeoCoordinates", ...business.geo },
      areaServed: [
        { "@type": "AdministrativeArea", name: "Santa Fe" },
        { "@type": "Country", name: "Argentina" },
      ],
      sameAs: [business.instagram],
      knowsAbout: ["Poliurea", "Rhino Linings", "Impermeabilización", "Protección de cajas de camionetas", "Recubrimientos antidesgaste"],
    },
  ],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="is-loading">
      <head>
        <noscript>
          <style>{".loader{display:none!important}"}</style>
        </noscript>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800;900&family=Barlow+Condensed:wght@800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <JsonLd data={structuredData} />
        {children}
      </body>
    </html>
  );
}
