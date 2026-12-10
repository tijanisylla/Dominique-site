import type { MetadataRoute } from "next";
import { config } from "@/lib/config";

export const dynamic = "force-static";

/** Empty in preview builds (no real domain yet); one canonical URL in production. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!config.isProduction || !config.siteUrl) return [];
  return [{ url: config.siteUrl + "/", changeFrequency: "yearly", priority: 1 }];
}
