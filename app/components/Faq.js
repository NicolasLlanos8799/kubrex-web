import JsonLd from "./JsonLd";
import { faqs } from "../data/faq";
import { servicios } from "../data/servicios";

export default function Faq() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className="faq" id="preguntas-frecuentes" aria-labelledby="faq-title">
      <JsonLd data={data} />
      <div className="faq-inner">
        <span className="section-kicker"><span className="kicker-line"></span> PREGUNTAS FRECUENTES</span>
        <h2 id="faq-title">Todo sobre la poliurea<br /><span>y su aplicación.</span></h2>
        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <nav className="faq-services" aria-label="Servicios de poliurea">
          <strong>Nuestros servicios:</strong>
          {servicios.map((s) => <a key={s.slug} href={`/servicios/${s.slug}`}>{s.nombre}</a>)}
          <a href="/que-es-la-poliurea">¿Qué es la poliurea?</a>
        </nav>
      </div>
    </section>
  );
}
