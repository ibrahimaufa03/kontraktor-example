import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { articles } from "@/data/insights";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/expertise", "/studio", "/insights", "/careers", "/contact", ...projects.map((p) => `/projects/${p.slug}`), ...articles.map((a) => `/insights/${a.slug}`)];
  return pages.map((p) => ({ url: `https://aksara.example${p}` }));
}
