import Script from "next/script";
import Footer from "../components/Footer";
import SubHeader from "../components/SubHeader";
import JsonLd from "../components/JsonLd";
import { servicios } from "../data/servicios";
import { absoluteUrl, siteUrl } from "../lib/site";

const description =
  "Qué es la poliurea, cómo se aplica, qué ventajas tiene frente a pinturas, membranas y bedliners, y en qué superficies se usa: camionetas, camiones, techos y maquinaria.";

export const metadata = {
  title: "¿Qué es la poliurea? Usos, ventajas y aplicación",
  description,
  alternates: { canonical: "/que-es-la-poliurea" },
  openGraph: { type: "article", url: "/que-es-la-poliurea", title: "¿Qué es la poliurea? | KUBREX", description },
};

const secciones = [
  { h: "¿Qué es la poliurea?", p: "La poliurea es un elastómero que se aplica por proyección con equipos especiales. Al curar, en cuestión de segundos, forma una capa continua, flexible y muy resistente, sin juntas ni uniones, que se adhiere directamente a la superficie." },
  { h: "¿Cómo se aplica?", p: "Primero se prepara la superficie (limpieza, tratamiento de óxido y lijado). Luego se proyecta el material con un equipo que lo mezcla y lo calienta, y se forma el recubrimiento sobre la pieza. Como cura rápido, el vehículo o equipo vuelve a trabajar en poco tiempo." },
  { h: "Ventajas frente a otros recubrimientos", p: "Frente a pinturas y selladores, la poliurea es mucho más gruesa y elástica y no se descascara. Frente a membranas asfálticas o protectores de caja de plástico, no tiene solapes ni juntas donde se acumulan humedad y suciedad, por lo que protege mejor contra la corrosión y las filtraciones." },
  { h: "¿Dónde se usa?", p: "En cajas de camionetas y camiones, hidrogrúas, volcadores, maquinaria agrícola, tolvas y sinfines, furgones, techos y cubiertas, tanques y estructuras industriales. En KUBREX la aplicamos con el sistema Rhino Linings." },
];

export default function QueEsPage() {
  const url = absoluteUrl("/que-es-la-poliurea");
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", headline: "¿Qué es la poliurea? Usos, ventajas y aplicación", description, mainEntityOfPage: url, inLanguage: "es-AR", author: { "@id": `${siteUrl}/#negocio` }, publisher: { "@id": `${siteUrl}/#negocio` } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "¿Qué es la poliurea?", item: url },
      ] },
    ],
  };
  return (
    <>
      <JsonLd data={data} />
      <SubHeader />
      <main className="works-page svc-page">
        <div className="works-inner svc-article">
          <h1>¿Qué es la <span>poliurea?</span></h1>
          <p className="works-lead">Guía rápida sobre el recubrimiento que protege camionetas, camiones, techos y maquinaria.</p>
          {secciones.map((x) => (<section key={x.h}><h2>{x.h}</h2><p>{x.p}</p></section>))}
          <section className="svc-more">
            <h2>Servicios con poliurea</h2>
            <ul>{servicios.map((s) => <li key={s.slug}><a href={`/servicios/${s.slug}`}>{s.nombre}</a></li>)}</ul>
          </section>
        </div>
      </main>
      <Footer />
      <Script src="/main.js" strategy="afterInteractive" />
    </>
  );
}
