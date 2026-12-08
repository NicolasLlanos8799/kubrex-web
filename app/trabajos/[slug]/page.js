import Script from "next/script";
import { notFound } from "next/navigation";
import SubHeader from "../../components/SubHeader";
import Lightbox from "../../components/Lightbox";
import { albums, getAlbum } from "../../data/trabajos";

export function generateStaticParams() {
  return albums.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const album = getAlbum(slug);
  if (!album) return {};
  return {
    title: `${album.nombre}: trabajos realizados | KUBREX`,
    description: `Fotos reales de trabajos de recubrimiento de poliurea en ${album.nombre}. ${album.descripcion}`,
  };
}

export default async function AlbumPage({ params }) {
  const { slug } = await params;
  const album = getAlbum(slug);
  if (!album) notFound();

  return (
    <>
      <SubHeader />
      <main className="works-page">
        <div className="works-inner">
          <a className="works-back" href="/trabajos">← Todos los álbumes</a>
          <span className="section-kicker"><span className="kicker-line"></span> {album.grupo.toUpperCase()}</span>
          <h1>{album.nombre}</h1>
          <p className="works-lead">{album.descripcion}</p>
          <Lightbox fotos={album.fotos} titulo={album.nombre} />
          <a className="works-cta" href="/#contacto">Consultanos por tu {album.nombre}</a>
        </div>
      </main>
      <Script src="/main.js" strategy="afterInteractive" />
    </>
  );
}
