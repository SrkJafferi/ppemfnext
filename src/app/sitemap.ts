import type { MetadataRoute } from "next";
import sitemapData from "@/data/sitemap.json";
import { PAGES } from "@/lib/site";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://ppemf.org").replace(/\/$/, "");
const lastmod: Record<string, string> = sitemapData;

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => {
    const isHome = page.route === "/";
    const isEvent = page.kind === "event";
    return {
      url: `${siteUrl}${page.route}`,
      lastModified: lastmod[page.route] ? new Date(lastmod[page.route]) : undefined,
      changeFrequency: isHome ? ("daily" as const) : ("monthly" as const),
      priority: isHome ? 1 : isEvent ? 0.6 : 0.8,
    };
  });
}
