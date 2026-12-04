export const REAL_PORTFOLIO_CATEGORIES = [
  "All Projects",
  "Investor Decks",
  "Business Plans",
  "MLM Software",
  "Web Development",
  "AI Automation",
  "Branding & Creative",
  "Web3 & Crypto",
] as const;

export type RealPortfolioCategory = (typeof REAL_PORTFOLIO_CATEGORIES)[number];

export interface RealProject {
  slug: string;
  name: string;
  category: Exclude<RealPortfolioCategory, "All Projects">;
  thumbnail: string;
  gallery: string[];
  pdfUrl?: string;
  description: string;
  projectUrl: string;
  technologies: string[];
  published: boolean;
}

/**
 * Central CMS-ready portfolio & PDF deck registry.
 * Rule: Only set `published: true` when real screenshots/PDFs exist in `public/assets/portfolio/`.
 */
export const realProjects: RealProject[] = [
  {
    slug: "aurex-capital",
    name: "AUREX CAPITAL — Investor & Event Presentation",
    category: "Investor Decks",
    thumbnail: "/assets/portfolio/aurex/cover.jpg",
    gallery: [
      "/assets/portfolio/aurex/cover.jpg",
      "/assets/portfolio/aurex/side-left.jpg",
      "/assets/portfolio/aurex/side-right.jpg",
    ],
    pdfUrl: "/assets/portfolio/pdfs/aurex-capital-presentation.pdf",
    description:
      "Official Aurex Capital Thailand 2026 LED screens and large-format stage presentation deck (15x12ft welcome screen and 4x12ft side panels).",
    projectUrl: "",
    technologies: ["Presentation PDF", "Stage LED Design", "Brand Identity"],
    published: true,
  },
  {
    slug: "voltera-global",
    name: "VOLTERA GLOBAL — Web3 Investor Deck",
    category: "Investor Decks",
    thumbnail: "",
    gallery: [],
    pdfUrl: "",
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "nexora-ai",
    name: "NEXORA AI — AI Ecosystem Presentation",
    category: "AI Automation",
    thumbnail: "",
    gallery: [],
    pdfUrl: "",
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "safal-ayurveda",
    name: "SAFAL AYURVEDA — Business Plan",
    category: "Business Plans",
    thumbnail: "",
    gallery: [],
    pdfUrl: "",
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "brighttej",
    name: "BRIGHTTEJ — Corporate Business Presentation",
    category: "Business Plans",
    thumbnail: "",
    gallery: [],
    pdfUrl: "",
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "alpha-one-web3",
    name: "ALPHA ONE WEB3 — Ecosystem Presentation",
    category: "Web3 & Crypto",
    thumbnail: "",
    gallery: [],
    pdfUrl: "",
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "aureus-global-ventures",
    name: "AUREUS GLOBAL VENTURES",
    category: "Web Development",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "eyenex",
    name: "EYENEX",
    category: "Business Plans",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "rmg-future",
    name: "RMG FUTURE",
    category: "MLM Software",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "sadguru-diamonds-world",
    name: "SADGURU DIAMONDS WORLD",
    category: "MLM Software",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "versus-global",
    name: "VERSUS GLOBAL",
    category: "Web Development",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "zino-capital",
    name: "ZINO CAPITAL",
    category: "Web3 & Crypto",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "sky-reach-capitals",
    name: "SKY REACH CAPITALS",
    category: "Branding & Creative",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "vana-vita",
    name: "VANA VITA",
    category: "Business Plans",
    thumbnail: "",
    gallery: [],
    description: "",
    projectUrl: "",
    technologies: [],
    published: false,
  },
  {
    slug: "extreme",
    name: "EXTREME",
    category: "Branding & Creative",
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
