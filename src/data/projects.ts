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
 * All published entries use verified PDF page renders and original PDFs in `public/assets/portfolio/`.
 */
export const realProjects: RealProject[] = [
  {
    slug: "aurex-capital",
    name: "AUREX CAPITAL — Investor Presentation",
    category: "Investor Decks",
    thumbnail: "/assets/portfolio/aurex-capital/cover.webp",
    gallery: [
      "/assets/portfolio/aurex-capital/cover.webp",
      "/assets/portfolio/aurex-capital/page-2.webp",
      "/assets/portfolio/aurex-capital/page-3.webp",
      "/assets/portfolio/aurex-capital/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/aurex-capital.pdf",
    description:
      "Corporate investor presentation and brand deck designed for Aurex Capital.",
    projectUrl: "",
    technologies: ["Investor Deck PDF", "Corporate Design", "Brand Identity"],
    published: true,
  },
  {
    slug: "voltera-global",
    name: "VOLTERA GLOBAL — Web3 Investor Deck",
    category: "Investor Decks",
    thumbnail: "/assets/portfolio/voltera-global/cover.webp",
    gallery: [
      "/assets/portfolio/voltera-global/cover.webp",
      "/assets/portfolio/voltera-global/page-2.webp",
      "/assets/portfolio/voltera-global/page-3.webp",
      "/assets/portfolio/voltera-global/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/voltera-global.pdf",
    description:
      "Multi-page Web3 & digital investment investor deck created for Voltera Global.",
    projectUrl: "",
    technologies: ["Investor Deck PDF", "Web3 Presentation", "Pitch Design"],
    published: true,
  },
  {
    slug: "nexora-ai",
    name: "NEXORA AI — AI Ecosystem Presentation",
    category: "AI Automation",
    thumbnail: "/assets/portfolio/nexora-ai/cover.webp",
    gallery: [
      "/assets/portfolio/nexora-ai/cover.webp",
      "/assets/portfolio/nexora-ai/page-2.webp",
      "/assets/portfolio/nexora-ai/page-3.webp",
      "/assets/portfolio/nexora-ai/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/nexora-ai.pdf",
    description:
      "AI mining ecosystem presentation and architecture deck for Nexora AI.",
    projectUrl: "",
    technologies: ["AI Ecosystem PDF", "Pitch Deck", "Visual Branding"],
    published: true,
  },
  {
    slug: "safal-ayurveda",
    name: "SAFAL AYURVEDA — Business Plan",
    category: "Business Plans",
    thumbnail: "/assets/portfolio/safal-ayurveda/cover.webp",
    gallery: [
      "/assets/portfolio/safal-ayurveda/cover.webp",
      "/assets/portfolio/safal-ayurveda/page-2.webp",
      "/assets/portfolio/safal-ayurveda/page-3.webp",
      "/assets/portfolio/safal-ayurveda/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/safal-ayurveda.pdf",
    description:
      "Healthcare and wellness direct selling business plan presentation for Safal Ayurveda.",
    projectUrl: "",
    technologies: ["Business Plan PDF", "Product MLM", "Brand Deck"],
    published: true,
  },
  {
    slug: "brighttej",
    name: "BRIGHTTEJ — Corporate Business Presentation",
    category: "Business Plans",
    thumbnail: "/assets/portfolio/brighttej/cover.webp",
    gallery: [
      "/assets/portfolio/brighttej/cover.webp",
      "/assets/portfolio/brighttej/page-2.webp",
      "/assets/portfolio/brighttej/page-3.webp",
      "/assets/portfolio/brighttej/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/brighttej.pdf",
    description:
      "Company vision and strategic roadmap presentation created for Brighttej.",
    projectUrl: "",
    technologies: ["Vision Roadmap PDF", "Corporate Deck", "Presentation"],
    published: true,
  },
  {
    slug: "alpha-one-web3",
    name: "ALPHA ONE WEB3 — Ecosystem Presentation",
    category: "Web3 & Crypto",
    thumbnail: "/assets/portfolio/alpha-one-web3/cover.webp",
    gallery: [
      "/assets/portfolio/alpha-one-web3/cover.webp",
      "/assets/portfolio/alpha-one-web3/page-2.webp",
      "/assets/portfolio/alpha-one-web3/page-3.webp",
      "/assets/portfolio/alpha-one-web3/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/alpha-one-web3.pdf",
    description:
      "Investor deck and Web3 ecosystem overview presentation for Alpha One Web3.",
    projectUrl: "",
    technologies: ["Investor Deck PDF", "Web3 Ecosystem", "Tokenomics Deck"],
    published: true,
  },
  {
    slug: "aureus-global-ventures",
    name: "AUREUS GLOBAL VENTURES — Business Presentation",
    category: "Investor Decks",
    thumbnail: "/assets/portfolio/aureus-global-ventures/cover.webp",
    gallery: [
      "/assets/portfolio/aureus-global-ventures/cover.webp",
      "/assets/portfolio/aureus-global-ventures/page-2.webp",
      "/assets/portfolio/aureus-global-ventures/page-3.webp",
      "/assets/portfolio/aureus-global-ventures/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/aureus-global-ventures.pdf",
    description:
      "Corporate venture presentation and business plan deck for Aureus Global Ventures.",
    projectUrl: "",
    technologies: ["Venture Deck PDF", "Corporate Branding", "Business Plan"],
    published: true,
  },
  {
    slug: "eyenex",
    name: "EYENEX — Ecosystem Presentation",
    category: "Web3 & Crypto",
    thumbnail: "/assets/portfolio/eyenex/cover.webp",
    gallery: [
      "/assets/portfolio/eyenex/cover.webp",
      "/assets/portfolio/eyenex/page-2.webp",
      "/assets/portfolio/eyenex/page-3.webp",
      "/assets/portfolio/eyenex/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/eyenex.pdf",
    description:
      "Digital ecosystem and investment platform presentation deck for Eyenex.",
    projectUrl: "",
    technologies: ["Ecosystem Deck PDF", "Pitch Presentation", "UI Direction"],
    published: true,
  },
  {
    slug: "rmg-future",
    name: "RMG FUTURE — Corporate Presentation",
    category: "MLM Software",
    thumbnail: "/assets/portfolio/rmg-future/cover.webp",
    gallery: [
      "/assets/portfolio/rmg-future/cover.webp",
      "/assets/portfolio/rmg-future/page-2.webp",
      "/assets/portfolio/rmg-future/page-3.webp",
      "/assets/portfolio/rmg-future/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/rmg-future.pdf",
    description:
      "Corporate business presentation and network growth deck for RMG Future.",
    projectUrl: "",
    technologies: ["Corporate Deck PDF", "Business Plan", "Branding"],
    published: true,
  },
  {
    slug: "sadguru-diamonds-world",
    name: "SADGURU DIAMONDS WORLD — Business Plan",
    category: "MLM Software",
    thumbnail: "/assets/portfolio/sadguru-diamonds-world/cover.webp",
    gallery: [
      "/assets/portfolio/sadguru-diamonds-world/cover.webp",
      "/assets/portfolio/sadguru-diamonds-world/page-2.webp",
      "/assets/portfolio/sadguru-diamonds-world/page-3.webp",
      "/assets/portfolio/sadguru-diamonds-world/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/sadguru-diamonds-world.pdf",
    description:
      "Gold & diamond business plan presentation created for Sadguru Diamonds World.",
    projectUrl: "",
    technologies: ["Business Plan PDF", "Network Marketing", "Visual Deck"],
    published: true,
  },
  {
    slug: "zino-capital",
    name: "ZINO CAPITAL — Investment Presentation",
    category: "Web3 & Crypto",
    thumbnail: "/assets/portfolio/zino-capital/cover.webp",
    gallery: [
      "/assets/portfolio/zino-capital/cover.webp",
      "/assets/portfolio/zino-capital/page-2.webp",
      "/assets/portfolio/zino-capital/page-3.webp",
      "/assets/portfolio/zino-capital/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/zino-capital.pdf",
    description:
      "Crypto and capital investment presentation deck created for Zino Capital.",
    projectUrl: "",
    technologies: ["Investor Deck PDF", "Crypto Presentation", "Brand UI"],
    published: true,
  },
  {
    slug: "vana-vita",
    name: "VANA VITA — Wellness Business Plan",
    category: "Business Plans",
    thumbnail: "/assets/portfolio/vana-vita/cover.webp",
    gallery: [
      "/assets/portfolio/vana-vita/cover.webp",
      "/assets/portfolio/vana-vita/page-2.webp",
      "/assets/portfolio/vana-vita/page-3.webp",
      "/assets/portfolio/vana-vita/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/vana-vita.pdf",
    description:
      "Wellness product business presentation created for Vana Vita Wellness Pvt. Ltd.",
    projectUrl: "",
    technologies: ["Business Plan PDF", "Wellness Brand", "Product Deck"],
    published: true,
  },
  {
    slug: "extreme",
    name: "EXTREME — Ecosystem Presentation",
    category: "Branding & Creative",
    thumbnail: "/assets/portfolio/extreme/cover.webp",
    gallery: [
      "/assets/portfolio/extreme/cover.webp",
      "/assets/portfolio/extreme/page-2.webp",
      "/assets/portfolio/extreme/page-3.webp",
      "/assets/portfolio/extreme/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/extreme.pdf",
    description:
      "Ecosystem presentation and digital branding deck created for Extreme.",
    projectUrl: "",
    technologies: ["Ecosystem PDF", "Brand Design", "Pitch Deck"],
    published: true,
  },
  {
    slug: "gmfx-global",
    name: "GMFX GLOBAL — Trading & Business Presentation",
    category: "Investor Decks",
    thumbnail: "/assets/portfolio/gmfx-global/cover.webp",
    gallery: [
      "/assets/portfolio/gmfx-global/cover.webp",
      "/assets/portfolio/gmfx-global/page-2.webp",
      "/assets/portfolio/gmfx-global/page-3.webp",
      "/assets/portfolio/gmfx-global/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/gmfx-global.pdf",
    description:
      "32-page global trading & corporate presentation deck for GMFX Global.",
    projectUrl: "",
    technologies: ["Investor Deck PDF", "Fintech Presentation", "Brand UI"],
    published: true,
  },
  {
    slug: "growmint-trade",
    name: "GROWMINT TRADE — 3D Business Plan",
    category: "MLM Software",
    thumbnail: "/assets/portfolio/growmint-trade/cover.webp",
    gallery: [
      "/assets/portfolio/growmint-trade/cover.webp",
      "/assets/portfolio/growmint-trade/page-2.webp",
      "/assets/portfolio/growmint-trade/page-3.webp",
      "/assets/portfolio/growmint-trade/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/growmint-trade.pdf",
    description:
      "20-page 3D business plan and compensation deck for GrowMint Trade.",
    projectUrl: "",
    technologies: ["3D Business Plan PDF", "MLM Presentation", "Visual Design"],
    published: true,
  },
  {
    slug: "infinity-dao",
    name: "INFINITY DAO — Web3 Ecosystem Deck",
    category: "Web3 & Crypto",
    thumbnail: "/assets/portfolio/infinity-dao/cover.webp",
    gallery: [
      "/assets/portfolio/infinity-dao/cover.webp",
      "/assets/portfolio/infinity-dao/page-2.webp",
      "/assets/portfolio/infinity-dao/page-3.webp",
      "/assets/portfolio/infinity-dao/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/infinity-dao.pdf",
    description:
      "17-page decentralized Web3 DAO presentation created for Infinity DAO.",
    projectUrl: "",
    technologies: ["Web3 Deck PDF", "DAO Architecture", "Tokenomics"],
    published: true,
  },
  {
    slug: "nexus-funds",
    name: "NEXUS FUNDS — Investment & Growth Plan",
    category: "Business Plans",
    thumbnail: "/assets/portfolio/nexus-funds/cover.webp",
    gallery: [
      "/assets/portfolio/nexus-funds/cover.webp",
      "/assets/portfolio/nexus-funds/page-2.webp",
      "/assets/portfolio/nexus-funds/page-3.webp",
      "/assets/portfolio/nexus-funds/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/nexus-funds.pdf",
    description:
      "21-page structured investment and business plan presentation for Nexus Funds.",
    projectUrl: "",
    technologies: ["Business Plan PDF", "Investment Deck", "Corporate UI"],
    published: true,
  },
  {
    slug: "polk-dao",
    name: "POLKDAO — Web3 & Governance Presentation",
    category: "Web3 & Crypto",
    thumbnail: "/assets/portfolio/polk-dao/cover.webp",
    gallery: [
      "/assets/portfolio/polk-dao/cover.webp",
      "/assets/portfolio/polk-dao/page-2.webp",
      "/assets/portfolio/polk-dao/page-3.webp",
      "/assets/portfolio/polk-dao/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/polk-dao.pdf",
    description:
      "19-page Web3 DAO governance and ecosystem pitch deck for PolkDAO.",
    projectUrl: "",
    technologies: ["Web3 Pitch PDF", "DAO Ecosystem", "Presentation"],
    published: true,
  },
  {
    slug: "webkey",
    name: "WEBKEY — Web3 Platform Presentation",
    category: "Web3 & Crypto",
    thumbnail: "/assets/portfolio/webkey/cover.webp",
    gallery: [
      "/assets/portfolio/webkey/cover.webp",
      "/assets/portfolio/webkey/page-2.webp",
      "/assets/portfolio/webkey/page-3.webp",
      "/assets/portfolio/webkey/page-4.webp",
    ],
    pdfUrl: "/assets/portfolio/pdfs/webkey.pdf",
    description:
      "13-page Web3 platform overview and digital ecosystem deck for Webkey.",
    projectUrl: "",
    technologies: ["Web3 Deck PDF", "Ecosystem Design", "Branding"],
    published: true,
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
];

export function getPublishedProjects(): RealProject[] {
  return realProjects.filter((p) => p.published);
}

export function getProjectBySlug(slug: string): RealProject | undefined {
  return realProjects.find((p) => p.slug === slug && p.published);
}
