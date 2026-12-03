export const REAL_PORTFOLIO_CATEGORIES = [
  "All Projects",
  "MLM Platforms",
  "Crypto & Web3",
  "AI Solutions",
  "Business Websites",
  "E-Commerce",
  "Mobile Applications",
  "Branding & Graphic Design",
  "Presentations & PPT",
  "Digital Marketing",
  "Other Projects",
] as const;

export type RealPortfolioCategory = (typeof REAL_PORTFOLIO_CATEGORIES)[number];

export interface RealProject {
  slug: string;
  name: string;
  category: Exclude<RealPortfolioCategory, "All Projects">;
  thumbnail: string;
  gallery: string[];
  description: string;
  projectUrl: string;
  technologies: string[];
  published: boolean;
}

/**
 * Central CMS-ready portfolio registry.
 * Rule: Only set `published: true` when real project screenshots/assets exist in `public/assets/portfolio/`.
 */
export const realProjects: RealProject[] = [
  {
    slug: "aurex-capital",
    name: "Aurex Capital",
    category: "Branding & Graphic Design",
    thumbnail: "/assets/portfolio/aurex/cover.jpg",
    gallery: [
      "/assets/portfolio/aurex/cover.jpg",
      "/assets/portfolio/aurex/side-left.jpg",
      "/assets/portfolio/aurex/side-right.jpg",
    ],
    description:
      "Large-format international event stage branding and LED screen creative suite (15x12ft welcome backdrop and 4x12ft side panels) produced for Aurex Capital.",
    projectUrl: "",
    technologies: ["Stage LED Design", "Brand Identity", "Print & Large Format"],
    published: true,
  },
  {
    slug: "nexora-ai",
    name: "Nexora AI",
    category: "AI Solutions",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "voltera-global",
    name: "Voltera Global",
    category: "Business Websites",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "aureus-global-ventures",
    name: "Aureus Global Ventures",
    category: "Business Websites",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "eyenex",
    name: "Eyenex",
    category: "Presentations & PPT",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "rmg-future",
    name: "RMG Future",
    category: "MLM Platforms",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "safal-ayurveda",
    name: "Safal Ayurveda",
    category: "E-Commerce",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "sadguru-diamonds-world",
    name: "Sadguru Diamonds World",
    category: "MLM Platforms",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "alpha-one-web3",
    name: "Alpha One Web3",
    category: "Crypto & Web3",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "versus-global",
    name: "Versus Global",
    category: "Business Websites",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "zino-capital",
    name: "Zino Capital",
    category: "Crypto & Web3",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "sky-reach-capitals",
    name: "Sky Reach Capitals",
    category: "Branding & Graphic Design",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "brighttej",
    name: "Brighttej",
    category: "Presentations & PPT",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "vana-vita",
    name: "Vana Vita",
    category: "E-Commerce",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "extreme",
    name: "Extreme",
    category: "Digital Marketing",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
];

export function getPublishedProjects(): RealProject[] {
  return realProjects.filter((p) => p.published);
}

export function getProjectBySlug(slug: string): RealProject | undefined {
  return realProjects.find((p) => p.slug === slug && p.published);
}
