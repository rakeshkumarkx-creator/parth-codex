export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const assetPath = (path: string) => `${BASE_PATH}${path}`;

export const CONTACT = {
  company: "PARTH CODEX",
  tagline: "Software Solutions",
  phoneDisplay: "91137 98955",
  phoneHref: "tel:+919113798955",
  whatsappHref:
    "https://wa.me/919113798955?text=Hello%20PARTH%20CODEX%2C%20I%20would%20like%20to%20discuss%20a%20project.",
};

export interface ServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  accent: string;
  items: string[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "mlm",
    title: "MLM & Direct Selling Software",
    subtitle: "Enterprise network marketing engines with automated payouts & genealogy.",
    href: "/mlm-software",
    accent: "from-blue-600 to-cyan-500",
    items: [
      "Binary MLM Software",
      "Unilevel MLM Software",
      "Matrix MLM Software",
      "Board Plan Software",
      "Generation Plan Software",
      "Hybrid MLM Software",
      "ROI / Investment Plan Software",
      "Product-Based MLM Software",
      "E-Wallet & Commission Management",
      "Repurchase & E-Commerce Integration",
    ],
  },
  {
    id: "web",
    title: "Web & Software Development",
    subtitle: "High-performance websites, SaaS portals, CRM, ERP & admin systems.",
    href: "/web-development",
    accent: "from-cyan-500 to-blue-600",
    items: [
      "Business Website",
      "Corporate Website",
      "E-Commerce Website",
      "Custom Web Applications",
      "CRM & ERP Software",
      "School & Management Software",
      "Custom Software Development",
      "Admin Dashboard",
    ],
  },
  {
    id: "crypto",
    title: "Crypto & Web3 Development",
    subtitle: "Secure blockchain platforms, wallets, tokenomics & exchange dashboards.",
    href: "/crypto-web3",
    accent: "from-purple-600 to-blue-600",
    items: [
      "Crypto Exchange Platforms",
      "Crypto Wallet Solutions",
      "Blockchain Applications",
      "Token Dashboard",
      "Staking Platforms",
      "Web3 Applications",
    ],
  },
  {
    id: "gaming",
    title: "Gaming & Entertainment",
    subtitle: "Multiplayer gaming apps, Ludo platforms & compliant betting software.",
    href: "/gaming-betting",
    accent: "from-indigo-600 to-purple-600",
    items: [
      "Gaming Applications",
      "Ludo Gaming Platforms",
      "Custom Gaming Software",
      "Betting Platform Development (where legally permitted)",
    ],
  },
  {
    id: "ai",
    title: "AI Digital Agency",
    subtitle: "Autonomous AI chatbots, voice agents & end-to-end workflow automation.",
    href: "/ai-digital-agency",
    accent: "from-blue-500 to-purple-600",
    items: [
      "AI Chatbots",
      "AI Voice Assistants",
      "AI Agents",
      "Business Automation",
      "AI Integration",
      "AI Content Solutions",
      "Workflow Automation",
    ],
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    subtitle: "Native and cross-platform Android & iOS apps built for speed.",
    href: "/mobile-app-development",
    accent: "from-cyan-500 to-indigo-600",
    items: [
      "Android Applications",
      "iOS Applications",
      "Business Mobile Apps",
      "Custom Applications",
    ],
  },
  {
    id: "creative",
    title: "Creative & Digital Marketing",
    subtitle: "Branding, posters, video editing, pitch decks, Meta Ads & WhatsApp growth.",
    href: "/services#creative",
    accent: "from-purple-500 to-cyan-500",
    items: [
      "Logo Design",
      "Graphic Design",
      "Branding",
      "Banner & Poster Design",
      "PPT & PDF Design",
      "Video Editing",
      "Social Media Creatives",
      "Facebook Ads",
      "Digital Marketing",
      "WhatsApp Business Messaging Solutions",
    ],
  },
  {
    id: "programming",
    title: "Programming & Technical Services",
    subtitle: "Core backend engineering, APIs, databases & custom technical builds.",
    href: "/services#programming",
    accent: "from-blue-600 to-indigo-600",
    items: [
      "Java Development",
      "Python Development",
      "API Integration",
      "Database Solutions",
      "Custom Technical Projects",
    ],
  },
];

export type MockupKind =
  | "mlm-dashboard"
  | "binary-unilevel"
  | "matrix-mlm"
  | "product-mlm"
  | "roi-dashboard"
  | "crypto-exchange"
  | "gaming-betting"
  | "ai-automation"
  | "ecommerce"
  | "website"
  | "mobile-app";

export interface FeaturedSolution {
  slug: string;
  title: string;
  category: string;
  description: string;
  kind: MockupKind;
  highlights: string[];
}

export const featuredSolutions: FeaturedSolution[] = [
  {
    slug: "mlm-software-dashboard",
    title: "MLM Software Dashboard",
    category: "MLM",
    description:
      "Complete member & admin control center with live payouts, E-Wallet ledger, KYC, and network analytics.",
    kind: "mlm-dashboard",
    highlights: ["Real-Time Genealogy", "Automated Payouts", "GST & TDS Ready"],
  },
  {
    slug: "binary-unilevel-management",
    title: "Binary & Unilevel Management System",
    category: "MLM",
    description:
      "Precision left/right leg matching, capping rules, and multi-level commission distribution.",
    kind: "binary-unilevel",
    highlights: ["PV/BV Tracking", "Pair Matching Engine", "Instant E-Pin"],
  },
  {
    slug: "matrix-mlm-platform",
    title: "Matrix MLM Platform",
    category: "MLM",
    description:
      "Configurable 2x2, 3x3, and forced matrix spillover logic with auto-cycle and board upgrades.",
    kind: "matrix-mlm",
    highlights: ["Auto Spillover", "Board Cycling", "Level Bonus Matrix"],
  },
  {
    slug: "product-based-mlm-ecommerce",
    title: "Product-Based MLM E-Commerce System",
    category: "E-Commerce",
    description:
      "Integrated online store with repurchase BV/PV calculation, franchise stock, and order dispatch.",
    kind: "product-mlm",
    highlights: ["Repurchase Store", "Franchise Inventory", "Cart + Wallet Pay"],
  },
  {
    slug: "roi-management-dashboard",
    title: "ROI Management Dashboard",
    category: "MLM",
    description:
      "Automated daily/weekly yield scheduling, maturity tracking, and withdrawal approval workflows.",
    kind: "roi-dashboard",
    highlights: ["Auto ROI Cron", "Compounding Rules", "Withdrawal Queue"],
  },
  {
    slug: "crypto-exchange-dashboard",
    title: "Crypto Exchange Dashboard",
    category: "Crypto",
    description:
      "High-speed spot orderbook, multi-chain wallet deposits, token staking, and KYC compliance.",
    kind: "crypto-exchange",
    highlights: ["Live Orderbook", "Multi-Chain Wallet", "Staking Pools"],
  },
  {
    slug: "betting-gaming-platform",
    title: "Betting & Gaming Platform",
    category: "Gaming",
    description:
      "Real-time multiplayer Ludo & compliant gaming lobby with instant wallet settlement.",
    kind: "gaming-betting",
    highlights: ["Multiplayer Rooms", "Anti-Cheat Engine", "Instant Wallet"],
  },
  {
    slug: "ai-automation-dashboard",
    title: "AI Automation Dashboard",
    category: "AI Solutions",
    description:
      "Autonomous AI chatbots, voice agents, and CRM workflow pipelines running 24/7.",
    kind: "ai-automation",
    highlights: ["AI Voice & Chat", "CRM Webhooks", "Lead Qualification"],
  },
];

export interface PortfolioItem {
  slug: string;
  title: string;
  category:
    | "MLM"
    | "Crypto"
    | "Gaming"
    | "Betting"
    | "E-Commerce"
    | "Websites"
    | "Mobile Apps"
    | "AI Solutions";
  label: string;
  summary: string;
  kind: MockupKind;
  image?: string;
  techStack: string[];
  features: string[];
}

export const portfolioCategories = [
  "All Projects",
  "MLM",
  "Crypto",
  "Gaming",
  "Betting",
  "E-Commerce",
  "Websites",
  "Mobile Apps",
  "AI Solutions",
] as const;

export const portfolioItems: PortfolioItem[] = [
  {
    slug: "mlm-software-dashboard",
    title: "Enterprise Binary & Matrix MLM Suite",
    category: "MLM",
    label: "Featured Build",
    summary:
      "Full-stack MLM portal featuring interactive genealogy tree, E-Wallet, E-Pin generator, and automated payout ledger.",
    kind: "mlm-dashboard",
    image: "/images/portfolio/mlm-dashboard.jpg",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Node.js"],
    features: [
      "Binary, Unilevel & Matrix plan engines",
      "Automated daily/weekly payout calculation",
      "Admin KYC & TDS compliance module",
    ],
  },
  {
    slug: "crypto-exchange-dashboard",
    title: "NexaChain Crypto Exchange & Staking",
    category: "Crypto",
    label: "Web3 Platform",
    summary:
      "Web3 trading terminal with real-time orderbook, multi-chain wallet integration, and token staking dashboard.",
    kind: "crypto-exchange",
    image: "/images/portfolio/crypto-exchange.jpg",
    techStack: ["React", "Solidity", "Web3.js", "Tailwind CSS"],
    features: [
      "Spot trading UI with live depth chart",
      "Non-custodial wallet connect & token swap",
      "APY staking pools & reward tracker",
    ],
  },
  {
    slug: "betting-gaming-platform",
    title: "Royal Ludo & Multiplayer Arena",
    category: "Gaming",
    label: "Gaming Suite",
    summary:
      "Real-time multiplayer gaming lobby with room matchmaking, tournament leaderboards, and wallet integration.",
    kind: "gaming-betting",
    image: "/images/portfolio/gaming-ludo.jpg",
    techStack: ["Next.js", "WebSockets", "Redis", "Node.js"],
    features: [
      "2-player & 4-player live match rooms",
      "Automated tournament bracket payouts",
      "Mobile-first responsive game lobby",
    ],
  },
  {
    slug: "compliant-sports-betting-console",
    title: "Live Odds & Compliant Betting Console",
    category: "Betting",
    label: "Sports Engine",
    summary:
      "Configurable sports & fantasy odds engine built strictly for jurisdictions where legally permitted.",
    kind: "gaming-betting",
    image: "/images/portfolio/betting-console.jpg",
    techStack: ["TypeScript", "WebSockets", "PostgreSQL", "Python"],
    features: [
      "Real-time odds feed & bet slip",
      "Geo-compliance & KYC age verification",
      "Instant wallet settlement & risk limits",
    ],
  },
  {
    slug: "product-based-mlm-ecommerce",
    title: "OmniCart Product MLM & Repurchase Store",
    category: "E-Commerce",
    label: "Commerce Suite",
    summary:
      "Modern e-commerce storefront integrated with BV/PV commission tracking and franchise stock management.",
    kind: "product-mlm",
    image: "/images/portfolio/ecommerce-mlm.jpg",
    techStack: ["Next.js", "Tailwind CSS", "Stripe / Razorpay", "Prisma"],
    features: [
      "Product catalog with BV/PV points",
      "One-click repurchase & wallet checkout",
      "Franchise & distributor order tracking",
    ],
  },
  {
    slug: "corporate-saas-website-platform",
    title: "FinEdge Corporate & SaaS Web Platform",
    category: "Websites",
    label: "Web Architecture",
    summary:
      "High-converting corporate & SaaS website with pitch-deck layout, SEO optimization, and lead capture.",
    kind: "website",
    image: "/images/portfolio/corporate-website.jpg",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    features: [
      "High-contrast neon executive UI",
      "Sub-second page load & SEO schema",
      "Integrated booking & CRM webhook",
    ],
  },
  {
    slug: "distributor-mobile-app-suite",
    title: "PulseNet Android & iOS Distributor App",
    category: "Mobile Apps",
    label: "Mobile Suite",
    summary:
      "Cross-platform mobile application for field distributors to track commissions, team growth, and orders.",
    kind: "mobile-app",
    image: "/images/portfolio/mobile-app.jpg",
    techStack: ["React Native", "TypeScript", "REST API"],
    features: [
      "Push notifications for payouts & leads",
      "Mobile genealogy tree & E-Wallet",
      "Biometric login & fast checkout",
    ],
  },
  {
    slug: "ai-automation-dashboard",
    title: "AutoFlow AI Agent & Voice Operations Hub",
    category: "AI Solutions",
    label: "AI Platform",
    summary:
      "Unified AI agency control panel managing WhatsApp chatbots, AI voice assistants, and automated CRM workflows.",
    kind: "ai-automation",
    image: "/images/portfolio/ai-automation.jpg",
    techStack: ["Next.js", "Python", "LLM APIs", "Webhooks"],
    features: [
      "24/7 AI Lead Qualification Chatbot",
      "AI Voice Assistant call routing",
      "Automated Meta Ads & WhatsApp sync",
    ],
  },
];

export const whyParthCodex = [
  {
    title: "Custom-Built Solutions",
    desc: "Tailored software engineered around your exact business logic—never cookie-cutter templates.",
  },
  {
    title: "Modern Technology",
    desc: "Built on Next.js, React, Python, Java, and cloud-native stacks for speed and reliability.",
  },
  {
    title: "Responsive Development",
    desc: "Mobile-first interfaces crafted for flawless experiences on Android, iPhone, and desktop.",
  },
  {
    title: "Scalable Architecture",
    desc: "Designed to handle thousands of concurrent users, transactions, and real-time payouts.",
  },
  {
    title: "Secure Development Practices",
    desc: "Encrypted wallets, role-based admin controls, and hardened API endpoints.",
  },
  {
    title: "Professional Design",
    desc: "International SaaS & pitch-deck aesthetics that build instant brand credibility.",
  },
  {
    title: "Technical Support",
    desc: "Dedicated post-launch maintenance, server monitoring, and rapid issue resolution.",
  },
  {
    title: "End-to-End Solutions",
    desc: "From logo, pitch deck, and software development to Meta Ads and AI automation.",
  },
];

export const workingProcess = [
  {
    step: "01",
    title: "Discover Requirements",
    desc: "We understand your business model, compensation plan, target market, and technical goals.",
  },
  {
    step: "02",
    title: "Planning & Strategy",
    desc: "System architecture, database schema, milestone roadmap, and tech stack finalization.",
  },
  {
    step: "03",
    title: "UI/UX Design",
    desc: "High-contrast SaaS & mobile-first interface prototypes tailored to your brand identity.",
  },
  {
    step: "04",
    title: "Development",
    desc: "Clean, modular frontend, backend APIs, wallet/payout engines, and AI integrations.",
  },
  {
    step: "05",
    title: "Testing & Quality Check",
    desc: "Rigorous security audits, load testing, payout accuracy checks, and mobile QA.",
  },
  {
    step: "06",
    title: "Launch & Support",
    desc: "Production deployment, team training, marketing launch, and ongoing technical support.",
  },
];

export const allServiceOptions: string[] = [
  "MLM & Direct Selling Software",
  "Binary / Unilevel / Matrix MLM",
  "Product-Based MLM & E-Commerce",
  "ROI / Investment Plan Software",
  "AI Digital Agency (Chatbots & Voice Agents)",
  "Business & Workflow Automation",
  "Business / Corporate Website",
  "Custom Web Application / CRM / ERP",
  "Crypto Exchange / Web3 / Staking Platform",
  "Gaming / Ludo / Compliant Betting Platform",
  "Android / iOS Mobile Application",
  "Creative, Branding & Digital Marketing",
  "Java / Python / API / Custom Tech Project",
];

export function getDemoProjectBySlug(slug: string) {
  const fromPortfolio = portfolioItems.find((p) => p.slug === slug);
  if (fromPortfolio) {
    return {
      slug: fromPortfolio.slug,
      title: fromPortfolio.title,
      category: fromPortfolio.category,
      label: fromPortfolio.label,
      summary: fromPortfolio.summary,
      kind: fromPortfolio.kind,
      image: fromPortfolio.image as string | undefined,
      techStack: fromPortfolio.techStack,
      features: fromPortfolio.features,
    };
  }
  const fromFeatured = featuredSolutions.find((f) => f.slug === slug);
  if (fromFeatured) {
    return {
      slug: fromFeatured.slug,
      title: fromFeatured.title,
      category: fromFeatured.category,
      label: "Featured Solution",
      summary: fromFeatured.description,
      kind: fromFeatured.kind,
      image: undefined as string | undefined,
      techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
      features: fromFeatured.highlights,
    };
  }
  return null;
}
