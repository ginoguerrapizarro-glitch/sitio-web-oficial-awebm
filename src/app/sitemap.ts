import type { MetadataRoute } from "next";
import { nav, site } from "@/data/site";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map((n) => n.href), ...services.map((s) => `/servicios/${s.slug}`)].map((p) => ({ url: `${site.url}${p === "/" ? "" : p}` }));
}
