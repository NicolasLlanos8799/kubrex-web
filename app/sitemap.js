import { albums } from "./data/trabajos";
import { siteUrl } from "../lib/site";

export default function sitemap() {
  const paths = ["", "/trabajos", "/aplicadores", ...albums.map((a) => `/trabajos/${a.slug}`)];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
