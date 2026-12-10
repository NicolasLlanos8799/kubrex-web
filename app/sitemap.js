import { albums } from "./data/trabajos";
import { servicios } from "./data/servicios";
import { absoluteUrl } from "./lib/site";

export default function sitemap() {
  const now = new Date();
  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/trabajos"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/servicios"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...servicios.map((s) => ({ url: absoluteUrl(`/servicios/${s.slug}`), lastModified: now, changeFrequency: "monthly", priority: 0.9 })),
    { url: absoluteUrl("/que-es-la-poliurea"), lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    ...albums.map((a) => ({
      url: absoluteUrl(`/trabajos/${a.slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ];
}
