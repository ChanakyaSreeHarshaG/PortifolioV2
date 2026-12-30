import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/work",
    "/ventures",
    "/ventures/sozo-connects",
    "/ventures/sozo",
    "/contact",
  ];

  const projectRoutes = PROJECTS.map((p) => `/work/${p.slug}`);

  return [...staticRoutes, ...projectRoutes].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/ventures/sozo-connects" ? 0.9 : 0.8,
  }));
}
