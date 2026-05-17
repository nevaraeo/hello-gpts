import type { MetadataRoute } from "next";

const BASE = "https://hellogptai.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: { path: string; priority: number; freq: "daily" | "weekly" | "monthly" }[] = [
    { path: "/", priority: 1.0, freq: "weekly" },
    { path: "/download", priority: 0.9, freq: "weekly" },
    { path: "/tools", priority: 0.8, freq: "weekly" },
    { path: "/solutions", priority: 0.8, freq: "weekly" },
    { path: "/pricing", priority: 0.7, freq: "monthly" },
    { path: "/blog", priority: 0.6, freq: "daily" },
    { path: "/about", priority: 0.5, freq: "monthly" },
  ];

  return routes.map((r) => ({
    url: `${BASE}${r.path}`,
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
