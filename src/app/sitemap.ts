import type { MetadataRoute } from "next";
import { getPublishedProjects } from "@/data/projects";
import { BASE_PATH } from "@/data/siteData";
import { SITE_URL } from "@/data/seo";

export const dynamic = "force-static";

const publicPaths = [
  "/",
  "/mlm-software/",
  "/binary-mlm-software/",
  "/unilevel-mlm-software/",
  "/matrix-mlm-software/",
  "/mlm-plans/",
  "/book-a-demo/",
  "/portfolio/",
  "/services/",
  "/about/",
  "/contact/",
  "/web-development/",
  "/mobile-app-development/",
  "/ai-digital-agency/",
  "/crypto-web3/",
  "/gaming-betting/",
  "/presentations/",
  "/privacy-policy/",
  "/terms-and-conditions/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `${SITE_URL}${BASE_PATH}/`;
  const pages: MetadataRoute.Sitemap = publicPaths.map((path, index) => ({
    url: `${base}${path.replace(/^\//, "")}`,
    changeFrequency: index < 7 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : index < 7 ? 0.85 : 0.55,
  }));

  const projects: MetadataRoute.Sitemap = getPublishedProjects().map((project) => ({
    url: `${base}portfolio/${project.slug}/`,
    changeFrequency: "monthly",
    priority: 0.45,
  }));

  return [...pages, ...projects];
}
