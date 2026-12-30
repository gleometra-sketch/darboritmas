import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();

  return [
    "",
    "/darbu-planavimas",
    "/darbo-laiko-apskaita",
    "/medziagu-uzsakymai",
    "/salygos",
    "/grazinimai",
    "/privatumas",
  ].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
  }));
}
