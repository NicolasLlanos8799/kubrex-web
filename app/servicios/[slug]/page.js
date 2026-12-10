import Script from "next/script";
import { notFound } from "next/navigation";
import Footer from "../../components/Footer";
import SubHeader from "../../components/SubHeader";
import JsonLd from "../../components/JsonLd";
import { servicios, getServicio } from "../../data/servicios";
import { absoluteUrl, siteUrl } from "../../lib/site";

export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getServicio(slug);
  if (!s) return {};
  const url = `/servicios/${s.slug}`;
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: `${s.title} | KUBREX`, description: s.description, images: [{ url: s.imagen, alt: s.alt }] },
    twitter: { card: "summary_large_image", title: `${s.title} | KUBREX`, description: s.description, images: [s.imagen] },
  };
}

const WA = "https://wa.me/5493424639391?text=";

export default async function ServicioPage({ params }) {
  const { slug } = await params;
  const s = getServicio(slug);
  if (!s) notFound();
  const url = absoluteUrl(`/servicios/${s.slug}`);
  const otros = servicios.filter((x) => x.slug !== s.slug).slice(0, 4);

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#servicio`,
        name: s.title,
        description: s.description,
        serviceType: s.nombre,
        url,
        image: absoluteUrl(s.imagen),
        provider: { "@id": `${siteUrl}/#negocio` },
        areaServed: { "@type": "Country", name: "Argentina" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Servicios", item: absoluteUrl("/servicios") },
          { "@type": "ListItem", position: 3, name: s.nombre, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={graph} />
      <SubHeader />
      <main className="works-page svc-page">
        <div className="works-inner">
          <a className="works-back" href="/servicios">← Todos los servicios</a>
          <div className="svc-hero">
            <div>
              <span className="tw-pill">{s.corto}</span>
              <h1>{s.h1}</h1>
              <p className="works-lead">{s.lead}</p>
              <a className="works-cta" href={`${WA}${encodeURIComponent(`Hola KUBREX, quiero consultar por: ${s.nombre}.`)}`} target="_blank" rel="noopener noreferrer">Pedí tu presupuesto por WhatsApp</a>
            </div>
            <img className="svc-image" src={s.imagen} alt={s.alt} />
          </div>

          <div className="svc-body">
            <div className="svc-text">
              {s.bloques.map((b) => (
                <section key={b.h}>
                  <h2>{b.h}</h2>
                  <p>{b.p}</p>
                </section>
              ))}
              <section>
                <h2>Cómo trabajamos</h2>
                <ol className="svc-steps">
                  <li><strong>Preparación de la superficie.</strong> Limpieza, tratamiento y lijado para asegurar la adherencia.</li>
                  <li><strong>Aplicación por proyección.</strong> Con equipo especializado y el sistema Rhino Linings.</li>
                  <li><strong>Curado y entrega.</strong> La poliurea cura rápido y el equipo vuelve a trabajar.</li>
                </ol>
              </section>
            </div>
            <aside className="svc-benefits">
              <h2>Beneficios</h2>
              <ul>{s.beneficios.map((b) => <li key={b}>{b}</li>)}</ul>
              <a className="svc-link" href={`/trabajos/${s.album}`}>Ver trabajos realizados →</a>
            </aside>
          </div>

          <section className="svc-faq">
            <h2>Preguntas frecuentes</h2>
            {s.faqs.map((f) => (
              <details key={f.q} className="svc-faq-item"><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </section>

          <section className="svc-more">
            <h2>Otros servicios</h2>
            <ul>
              {otros.map((o) => <li key={o.slug}><a href={`/servicios/${o.slug}`}>{o.nombre}</a></li>)}
              <li><a href="/que-es-la-poliurea">¿Qué es la poliurea?</a></li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
      <Script src="/main.js" strategy="afterInteractive" />
    </>
  );
}
