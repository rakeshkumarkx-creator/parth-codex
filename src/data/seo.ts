import type { Metadata } from "next";

export const SITE_URL = "https://parthcodex.in";
export const SITE_NAME = "PARTH CODEX";
export const DEFAULT_OG_IMAGE = "/assets/hero/mlm-platform-hero.webp";

export function pageMetadata({
  path,
  title,
  description,
  image = DEFAULT_OG_IMAGE,
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const canonical = path.endsWith("/") ? path : `${path}/`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      images: [{ url: image, alt: "PARTH CODEX software platform illustration" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
