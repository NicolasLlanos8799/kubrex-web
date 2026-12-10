import Script from "next/script";
import SubHeader from "../components/SubHeader";
import InstagramCta from "../components/InstagramCta";
import TrabajosExplorer from "../components/TrabajosExplorer";
import { albums, resumen, thumb } from "../data/trabajos";

export const metadata = {
  title: "Trabajos realizados | KUBREX",
  description: "Galería de trabajos de KUBREX, ordenados por tipo de vehículo y equipo: Hilux, F150 Raptor, furgón, hidrogrúas, camiones livianos, máquinas agrícolas y más.",
};

export default function TrabajosPage() {
  // Datos mínimos para el cliente: 3 muestras por álbum (la portada + 2 fotos reales, sin cuadros de video ni capturas)
  const items = albums.map((a) => {
    const otras = a.fotos
      .map((f) => f.src)
      .filter((src) => src !== a.portada && !src.includes(".poster") && !/screenshot/i.test(src))
      .slice(0, 2);
    return {
      slug: a.slug,
      nombre: a.nombre,
      grupo: a.grupo,
      fotos: a.fotos.length,
      muestras: [a.portada, ...otras].map((src) => thumb(src, 700)),
    };
  });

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
            </div>
            <p className="tw-hero-lead">
              Más de {resumen.totalTrabajos} trabajos aplicados. Elegí un álbum para ver cómo quedó cada tipo de vehículo o equipo.
            </p>
          </section>

          <TrabajosExplorer items={items} />
          <InstagramCta />
        </div>
      </main>
      <Script src="/main.js" strategy="afterInteractive" />
    </>
  );
}
