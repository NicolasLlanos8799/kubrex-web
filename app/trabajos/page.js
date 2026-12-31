import Script from "next/script";
import Footer from "../components/Footer";
import SubHeader from "../components/SubHeader";
import InstagramCta from "../components/InstagramCta";
import JsonLd from "../components/JsonLd";
import { migas } from "../../lib/schema";
import { albums, resumen, thumb } from "../data/trabajos";

export const metadata = {
  alternates: { canonical: "/trabajos" },
  title: "Trabajos realizados | KUBREX",
  description: "Galería de trabajos de KUBREX, ordenados por tipo de vehículo y equipo: Hilux, F150 Raptor, furgón, hidrogrúas, camiones livianos, máquinas agrícolas y más.",
};

export default function TrabajosPage() {
  return (
    <div className="tl-wrap">
      <JsonLd data={migas([["Trabajos realizados", "/trabajos"]])} />
      <SubHeader />
      <main>
        <section className="applications tl-section" aria-labelledby="tl-title">
          <div className="applications-inner">
            <div className="applications-heading">
              <div className="applications-intro">
                <span className="section-kicker"><span className="kicker-line"></span> TRABAJOS REALIZADOS</span>
                <h1 id="tl-title">Nuestros<br /><span>trabajos.</span></h1>
              </div>
              <p className="applications-lead">
                Más de {resumen.totalTrabajos} trabajos aplicados. Elegí un álbum para ver cómo quedó cada tipo de vehículo o equipo.
              </p>
            </div>

            <div className="applications-grid">
              {albums.map((a, i) => (
                <a
                  key={a.slug}
                  className={`application-card ${i < 2 ? "application-card--large" : "application-card--small"} tl-card`}
                  href={`/trabajos/${a.slug}`}
                >
                  <img src={thumb(a.portada, i < 2 ? 1400 : 900)} alt={`Álbum ${a.nombre}`} loading={i < 3 ? "eager" : "lazy"} />
                  <span className="application-shade" aria-hidden="true"></span>
                  <span className="application-content">
                    <span className="application-index">{a.grupo} <span>/ {a.fotos.length} {a.fotos.length === 1 ? "foto" : "fotos"}</span></span>
                    <span className="application-title">{a.nombre}</span>
                    <span className="application-description">{a.descripcion}</span>
                  </span>
                </a>
              ))}
            </div>

            <InstagramCta />
          </div>
        </section>
      </main>
      <Footer />
      <Script src="/main.js" strategy="afterInteractive" />
    </div>
  );
}
