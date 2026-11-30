import "./globals.css";

export const metadata = {
  title: "KUBREX | Recubrimientos de alta resistencia con poliurea",
  description:
    "KUBREX. Recubrimientos de alta resistencia con poliurea para proteger vehículos, maquinaria, techos y superficies industriales.",
  icons: {
    icon: "/assets/logo-circle.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080d15",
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
      <body>{children}</body>
    </html>
  );
}
