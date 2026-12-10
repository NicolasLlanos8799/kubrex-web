import Script from "next/script";
import SubHeader from "../components/SubHeader";
import { albums, resumen } from "../data/trabajos";

export const metadata = {
  title: "Trabajos realizados | KUBREX",
  description: "Galería de trabajos de KUBREX, ordenados por tipo de vehículo y equipo: Hilux, F150 Raptor, furgón, hidrogrúas, camiones livianos, máquinas agrícolas y más.",
};

export default function TrabajosPage() {
  const grupos = [...new Set(albums.map((a) => a.grupo))];

  return (
    <>
      <SubHeader />
      <main className="works-page">
        <div className="works-inner">
          <a className="works-back" href="/#trabajos">← Volver al inicio</a>
          <span className="section-kicker"><span className="kicker-line"></span> TRABAJOS REALIZADOS</span>
          <h1>Nuestros<br /><span>trabajos.</span></h1>
          <p className="works-lead">
            Más de {resumen.totalTrabajos} trabajos aplicados. Elegí un álbum para ver cómo quedó cada tipo de vehículo o equipo.
          </p>

          {grupos.map((grupo) => (
            <section key={grupo} className="works-group" aria-label={grupo}>
              <h2 className="works-group-title">{grupo}</h2>
              <div className="album-grid">
                {albums.filter((a) => a.grupo === grupo).map((a) => (
                  <a key={a.slug} className="album-card" href={`/trabajos/${a.slug}`}>
                    <img src={a.portada} alt={`Álbum ${a.nombre}`} loading="lazy" />
                    <span className="album-shade" aria-hidden="true"></span>
                    <span className="album-info">
                      <strong>{a.nombre}</strong>
                      <small>{a.fotos.length} {a.fotos.length === 1 ? "foto" : "fotos"} →</small>
                    </span>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Script src="/main.js" strategy="afterInteractive" />
    </>
  );
}
