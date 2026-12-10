import Script from "next/script";
import SubHeader from "../components/SubHeader";
import { albums, resumen } from "../data/trabajos";

export const metadata = {
  title: "Trabajos realizados | KUBREX",
  description: "Galería de trabajos de KUBREX, ordenados por tipo de vehículo y equipo: Hilux, F150 Raptor, furgón, hidrogrúas, camiones livianos, máquinas agrícolas y más.",
};

export default function TrabajosPage() {
  const totalFotos = albums.reduce((n, a) => n + a.fotos.length, 0);

  return (
    <>
      <SubHeader />
      <main className="works-page">
        <div className="works-inner">
          <a className="works-back" href="/#trabajos">← Volver al inicio</a>
          <div className="works-hero">
            <div>
              <span className="section-kicker"><span className="kicker-line"></span> TRABAJOS REALIZADOS</span>
              <h1>Nuestros<br /><span>trabajos.</span></h1>
            </div>
            <div className="works-hero-side">
              <p className="works-lead">
                Más de {resumen.totalTrabajos} trabajos aplicados. Elegí un álbum para ver cómo quedó cada tipo de vehículo o equipo.
              </p>
              <dl className="works-stats">
                <div><dt>{albums.length}</dt><dd>álbumes</dd></div>
                <div><dt>{totalFotos}</dt><dd>fotos</dd></div>
              </dl>
            </div>
          </div>

          <div className="album-grid album-grid--all">
            {albums.map((a, i) => (
              <a key={a.slug} className="album-card" href={`/trabajos/${a.slug}`}>
                <img src={a.portada} alt={`Álbum ${a.nombre}`} loading={i < 4 ? "eager" : "lazy"} />
                <span className="album-shade" aria-hidden="true"></span>
                <span className="album-tag">{a.grupo}</span>
                <span className="album-arrow" aria-hidden="true">↗</span>
                <span className="album-info">
                  <strong>{a.nombre}</strong>
                  <small>{a.fotos.length} {a.fotos.length === 1 ? "foto" : "fotos"}</small>
                </span>
              </a>
            ))}
          </div>
        </div>
      </main>
      <Script src="/main.js" strategy="afterInteractive" />
    </>
  );
}
