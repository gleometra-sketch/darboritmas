import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** Robots.txt nėra prieigos kontrolė; jautrūs maršrutai apsaugomi autentifikacija ir noindex metaduomenimis. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/d/", "/sms"] }],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
