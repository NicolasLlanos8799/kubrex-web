import Script from "next/script";
import Footer from "../components/Footer";
import SubHeader from "../components/SubHeader";
import JsonLd from "../components/JsonLd";
import { servicios } from "../data/servicios";
import { absoluteUrl } from "../lib/site";

export const metadata = {
  title: "Servicios de recubrimiento con poliurea",
  description:
    "Servicios de KUBREX: protección de cajas de camionetas, impermeabilización de techos, camiones, hidrogrúas, maquinaria agrícola, furgones y equipos industriales con poliurea.",
  alternates: { canonical: "/servicios" },
  openGraph: { url: "/servicios", title: "Servicios de recubrimiento con poliurea | KUBREX" },
};

export default function ServiciosPage() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: servicios.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.nombre, url: absoluteUrl(`/servicios/${s.slug}`) })),
  };
  return (
    <>
      <JsonLd data={data} />
      <SubHeader />
      <main className="works-page svc-page">
        <div className="works-inner">
          <h1>Servicios de <span>poliurea.</span></h1>
          <p className="works-lead">Aplicamos recubrimientos de poliurea de alta resistencia (sistema Rhino Linings) en vehículos, maquinaria, techos y equipos industriales.</p>
          <div className="svc-grid">
            {servicios.map((s) => (
              <a key={s.slug} className="svc-card" href={`/servicios/${s.slug}`}>
                <img src={s.imagen} alt={s.alt} loading="lazy" />
                <span className="svc-card-body"><small>{s.corto}</small><strong>{s.nombre}</strong><span>{s.lead}</span></span>
              </a>
            ))}
            <a className="svc-card svc-card--text" href="/que-es-la-poliurea"><span className="svc-card-body"><small>Guía</small><strong>¿Qué es la poliurea?</strong><span>Qué es, cómo se aplica y en qué se diferencia de otros recubrimientos.</span></span></a>
          </div>
        </div>
      </main>
      <Footer />
      <Script src="/main.js" strategy="afterInteractive" />
    </>
  );
}
