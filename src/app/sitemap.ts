import type { MetadataRoute } from "next";
import { SERVICE_PILLARS, SITE_CONFIG } from "@/data/agency-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/services", changeFrequency: "monthly", priority: 0.9 },
    { path: "/process", changeFrequency: "monthly", priority: 0.85 },
    { path: "/case-studies", changeFrequency: "monthly", priority: 0.9 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.85 },
  ];

  const pillarRoutes = SERVICE_PILLARS.map((pillar) => ({
    path: `/services/${pillar.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...pillarRoutes].map((route) => ({
    url: `${SITE_CONFIG.domain}${route.path}`,
    lastModified: SITE_CONFIG.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
