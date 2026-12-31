import { albums } from "./data/trabajos";
import { siteUrl } from "../lib/site";

const abs = (src) => new URL(src, siteUrl).href;

export default function sitemap() {
  const paginas = ["", "/trabajos", "/aplicadores"].map((path) => ({ url: `${siteUrl}${path}` }));
  // las fotos de cada álbum van en el sitemap para que aparezcan en Google Imágenes
  const galerias = albums.map((a) => ({
    url: `${siteUrl}/trabajos/${a.slug}`,
    images: a.fotos.map((f) => abs(f.src)),
  }));
  return [...paginas, ...galerias];
}
