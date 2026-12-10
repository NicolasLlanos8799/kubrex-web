import Script from "next/script";
import { notFound } from "next/navigation";
import Footer from "../../components/Footer";
import SubHeader from "../../components/SubHeader";
import InstagramCta from "../../components/InstagramCta";
import Lightbox from "../../components/Lightbox";
import JsonLd from "../../components/JsonLd";
import { absoluteUrl } from "../../lib/site";
import { albums, getAlbum, thumb } from "../../data/trabajos";

export function generateStaticParams() {
  return albums.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const album = getAlbum(slug);
  if (!album) return {};
  const title = `${album.nombre}: recubrimiento de poliurea`;
  const description = `Trabajos de recubrimiento de poliurea en ${album.nombre}. ${album.descripcion}`;
  const url = `/trabajos/${album.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: `${title} | KUBREX`, description, images: [{ url: album.portada, alt: `Álbum ${album.nombre}` }] },
    twitter: { card: "summary_large_image", title: `${title} | KUBREX`, description, images: [album.portada] },
  };
}

export default async function AlbumPage({ params }) {
  const { slug } = await params;
  const album = getAlbum(slug);
  if (!album) notFound();

  // los 4 álbumes siguientes (circular), para seguir navegando
  const i = albums.findIndex((a) => a.slug === slug);
  const otros = [1, 2, 3, 4].map((n) => albums[(i + n) % albums.length]);

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Trabajos", item: absoluteUrl("/trabajos") },
      { "@type": "ListItem", position: 3, name: album.nombre, item: absoluteUrl(`/trabajos/${album.slug}`) },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <SubHeader />
      <main className="works-page tw-page">
        <header className="tw-album-hero" style={{ "--cover": `url("${thumb(album.portada, 900)}")` }}>
          <div className="works-inner tw-album-hero-inner">
            <a className="works-back" href="/trabajos">← Todos los álbumes</a>
            <span className="tw-pill">{album.grupo}</span>
            <h1>{album.nombre}</h1>
            <p className="works-lead">{album.descripcion}</p>
            <span className="tw-count">{album.fotos.length} {album.fotos.length === 1 ? "foto" : "fotos"}</span>
          </div>
        </header>
        <div className="works-inner">
          <Lightbox fotos={album.fotos} titulo={album.nombre} />
          <a className="works-cta" href="/#contacto">Consultanos por tu {album.nombre}</a>

          <InstagramCta />

          <section className="works-more" aria-label="Más trabajos">
            <h2>Más trabajos</h2>
            <div className="album-grid album-grid--more">
              {otros.map((a) => (
                <a key={a.slug} className="album-card" href={`/trabajos/${a.slug}`}>
                  <img src={a.portada} alt={`Álbum ${a.nombre}`} loading="lazy" />
                  <span className="album-shade" aria-hidden="true"></span>
                  <span className="album-tag">{a.grupo}</span>
                  <span className="album-info">
                    <strong>{a.nombre}</strong>
                    <small>{a.fotos.length} {a.fotos.length === 1 ? "foto" : "fotos"}</small>
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <Script src="/main.js" strategy="afterInteractive" />
    </>
  );
}
