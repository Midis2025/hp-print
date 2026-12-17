import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { troubleshootingGuides } from "@/data/troubleshooting";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;

  const staticRoutes = [
    "/",
    "/services",
    "/troubleshooting",
    "/printer-setup",
    "/support-request",
    "/about",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/cookie-policy",
    "/terms-and-conditions",
    "/service-disclaimer",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.7,
  }));

  for (const service of services) {
    entries.push({
      url: `${baseUrl}/services/${service.slug}`,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  for (const guide of troubleshootingGuides) {
    entries.push({
      url: `${baseUrl}/troubleshooting/${guide.slug}`,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  return entries;
}
