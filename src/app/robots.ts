import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/seo";
import { BASE_PATH } from "@/data/siteData";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}${BASE_PATH}/sitemap.xml`,
    host: SITE_URL,
  };
}
