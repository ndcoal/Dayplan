import type { MetadataRoute } from "next";
import { tools } from "@/lib/tools";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/tools", "/planner", "/notes", "/settings", "/privacy", "/about"];
  const toolRoutes = tools.map((tool) => `/tools/${tool.slug}`);

  const lastModified = new Date();
  return [...staticRoutes, ...toolRoutes].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route.startsWith("/tools/") ? 0.8 : 0.6,
  }));
}
