import type { MetadataRoute } from "next";
import { publicPaths, publicUrl } from "@/lib/public-paths";

/**
 * Build-time static sitemap. `new Date()` used to opt this metadata route
 * into dynamic/ISR rendering; cache misses then 500'd while robots.txt
 * still advertised /sitemap.xml. Force-static + no request-time Date keeps
 * the XML a CDN file generated at build.
 */
export const dynamic = "force-static";
export const revalidate = false;

/** Fixed at build time so the sitemap stays a static file. */
const lastModified = "2026-11-10";

/** Pages that gained real floor media, or new event URLs, on 14 Dec 2026. */
const mediaLastModified = "2026-12-14";
const mediaTouched = new Set([
  "",
  "/gallery",
  "/events",
  "/events/birthdays",
  "/events/birthday-decoration",
  "/events/naming-ceremony",
  "/events/engagements",
  "/events/housewarming",
  "/events/anniversary",
  "/events/haldi",
  "/events/welcome-baby",
  "/guides/wedding-planner-sinhgad-road",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths().map((path) => ({
    url: publicUrl(path),
    lastModified: mediaTouched.has(path) ? mediaLastModified : lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority:
      path === ""
        ? 1
        : path.startsWith("/locations") || path.startsWith("/guides")
          ? 0.8
          : 0.6,
  }));
}
