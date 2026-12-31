import "./globals.css";
import Clarity from "./components/Clarity";
import { siteUrl } from "../lib/site";

export const metadata = {
  metadataBase: new URL(siteUrl),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  title: "KUBREX | Recubrimientos de alta resistencia con poliurea",
  description:
    "KUBREX. Recubrimientos de alta resistencia con poliurea para proteger vehículos, maquinaria, techos y superficies industriales.",
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "KUBREX",
    title: "KUBREX | Recubrimientos de poliurea",
    description:
      "Protección de alta resistencia para camionetas, maquinaria y superficies industriales. Franck, Santa Fe.",
  },
  twitter: {
    card: "summary_large_image",
    title: "KUBREX | Recubrimientos de poliurea",
    description:
      "Protección de alta resistencia para camionetas, maquinaria y superficies industriales.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR" className="is-loading">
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
        {children}
        <Clarity />
      </body>
    </html>
  );
}
