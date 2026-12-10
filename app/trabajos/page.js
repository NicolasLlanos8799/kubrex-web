import Script from "next/script";
import Footer from "../components/Footer";
import SubHeader from "../components/SubHeader";
import InstagramCta from "../components/InstagramCta";
import TrabajosExplorer from "../components/TrabajosExplorer";
import { albums, resumen, thumb } from "../data/trabajos";

export const metadata = {
  title: "Trabajos realizados | KUBREX",
  description: "Galería de trabajos de KUBREX, ordenados por tipo de vehículo y equipo: Hilux, F150 Raptor, furgón, hidrogrúas, camiones livianos, máquinas agrícolas y más.",
};

export default function TrabajosPage() {
  // Datos mínimos para el cliente (miniaturas livianas; segunda foto = primera que no sea un cuadro de video)
  const items = albums.map((a, i) => {
    const segunda = a.fotos.find((f) => f.src !== a.portada && !f.src.includes(".poster"));
    return {
      slug: a.slug,
      nombre: a.nombre,
      grupo: a.grupo,
      n: i + 1,
      fotos: a.fotos.length,
      portada: thumb(a.portada, 900),
      segunda: segunda ? thumb(segunda.src, 900) : null,
    };
  });
  const collage = ["hidrogruas", "toyota-hilux", "impermeabilizacion"]
    .map((s) => albums.find((a) => a.slug === s))
    .filter(Boolean);

  return (
    <>
      <SubHeader />
      <main className="works-page tw-page">
        <div className="works-inner">
          <section className="tw-hero" aria-labelledby="tw-title">
            <div className="tw-hero-copy">
              <a className="works-back" href="/#trabajos">← Volver al inicio</a>
              <span className="section-kicker"><span className="kicker-line"></span> TRABAJOS REALIZADOS</span>
              <h1 id="tw-title">Nuestros<br /><span>trabajos.</span></h1>
              <p className="works-lead">
                Más de {resumen.totalTrabajos} trabajos aplicados. Elegí un álbum para ver cómo quedó cada tipo de vehículo o equipo.
              </p>
            </div>
            <div className="tw-hero-collage" aria-hidden="true">
              {collage.map((a, i) => (
                <span key={a.slug} className={`tw-tile tw-tile--${i + 1}`}>
                  <img src={thumb(a.portada, 700)} alt="" loading="eager" />
                </span>
              ))}
            </div>
          </section>

          <TrabajosExplorer items={items} />
          <InstagramCta />
        </div>
      </main>
      <Footer />
      <Script src="/main.js" strategy="afterInteractive" />
    </>
  );
}
