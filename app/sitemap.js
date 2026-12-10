import { albums } from "./data/trabajos";
import { servicios } from "./data/servicios";
import { zonas } from "./data/zonas";
import { modelos } from "./data/modelos";
import { absoluteUrl } from "./lib/site";

export default function sitemap() {
  const now = new Date();
  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/trabajos"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/servicios"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...servicios.map((s) => ({ url: absoluteUrl(`/servicios/${s.slug}`), lastModified: now, changeFrequency: "monthly", priority: 0.9 })),
    { url: absoluteUrl("/que-es-la-poliurea"), lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl("/poliurea-vs-bedliner-vs-pintura-anticorrosiva"), lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    ...zonas.map((z) => ({ url: absoluteUrl(`/poliurea-en/${z.slug}`), lastModified: now, changeFrequency: "monthly", priority: 0.7 })),
    ...modelos.map((m) => ({ url: absoluteUrl(`/proteccion-caja/${m.slug}`), lastModified: now, changeFrequency: "monthly", priority: 0.7 })),
    ...albums.map((a) => ({
      url: absoluteUrl(`/trabajos/${a.slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ];
}
