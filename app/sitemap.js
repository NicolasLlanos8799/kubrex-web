import { albums } from "./data/trabajos";
import { absoluteUrl } from "./lib/site";

export default function sitemap() {
  const now = new Date();
  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/trabajos"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...albums.map((a) => ({
      url: absoluteUrl(`/trabajos/${a.slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ];
}
