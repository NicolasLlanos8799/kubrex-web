import JsonLd from "./JsonLd";
import SubHeader from "./SubHeader";
import Footer from "./Footer";
import Script from "next/script";
import { absoluteUrl, siteUrl } from "../lib/site";

const WA = "https://wa.me/5493424639391?text=";

/* Plantilla común de las páginas de aterrizaje SEO (zonas, modelos). */
export default function Landing({ path, h1, lead, kicker, secciones, puntos, faqs, links, linksTitulo, serviceName, area, waText, albumHref, breadcrumb }) {
  const url = absoluteUrl(path);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": `${url}#servicio`, name: serviceName, url, provider: { "@id": `${siteUrl}/#negocio` }, areaServed: area },
      { "@type": "BreadcrumbList", itemListElement: breadcrumb.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: absoluteUrl(b.path) })) },
      { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <>
      <JsonLd data={data} />
      <SubHeader />
      <main className="works-page svc-page">
        <div className="works-inner svc-article">
          <a className="works-back" href="/servicios">← Todos los servicios</a>
          <span className="tw-pill">{kicker}</span>
          <h1>{h1}</h1>
          <p className="works-lead">{lead}</p>
          <a className="works-cta" href={`${WA}${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer">Pedí tu presupuesto por WhatsApp</a>
          {secciones.map((x) => (<section key={x.h}><h2>{x.h}</h2><p>{x.p}</p></section>))}
          {puntos ? (<section><h2>Beneficios de la poliurea</h2><ul className="svc-points">{puntos.map((p) => <li key={p}>{p}</li>)}</ul></section>) : null}
          <section className="svc-faq">
            <h2>Preguntas frecuentes</h2>
            {faqs.map((f) => (<details key={f.q} className="svc-faq-item"><summary>{f.q}</summary><p>{f.a}</p></details>))}
          </section>
          <section className="svc-more">
            <h2>{linksTitulo}</h2>
            <ul>{links.map((l) => <li key={l.href}><a href={l.href}>{l.text}</a></li>)}{albumHref ? <li><a href={albumHref}>Ver trabajos realizados</a></li> : <li><a href="/trabajos">Ver trabajos realizados</a></li>}</ul>
          </section>
        </div>
      </main>
      <Footer />
      <Script src="/main.js" strategy="afterInteractive" />
    </>
  );
}
