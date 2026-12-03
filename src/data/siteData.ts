export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const assetPath = (path: string) => `${BASE_PATH}${path}`;

export const CONTACT = {
  company: "PARTH CODEX",
  category: "AI & Software Agency",
  tagline: "BUILD. AUTOMATE. SCALE YOUR BUSINESS WITH TECHNOLOGY.",
  phoneDisplay: "91137 98955",
  phoneHref: "tel:+919113798955",
  whatsappHref:
    "https://wa.me/919113798955?text=Hello%20PARTH%20CODEX%2C%20I%20would%20like%20to%20discuss%20a%20project.",
};

export interface ServiceCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  href: string;
  accent: string;
  items: string[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "mlm",
    code: "CATEGORY A",
    title: "MLM Software Development",
    subtitle:
      "Custom direct selling engines, genealogy trees, E-Wallets, and automated payout systems.",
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
      "Admin Dashboard",
      "Member Dashboard",
      "Genealogy System",
      "Automated Payout Management",
      "MLM Mobile Applications",
      "Custom Direct Selling Software",
    ],
  },
  {
    id: "ai",
    code: "CATEGORY B",
    title: "AI Solutions & Automation",
    subtitle:
      "Intelligent chatbots, voice assistants, autonomous AI agents, and business workflow automation.",
    href: "/ai-digital-agency",
    accent: "from-indigo-600 to-blue-500",
    items: [
      "AI Chatbots",
      "AI Voice Assistants",
      "AI Agents",
      "Autonomous AI Agents",
      "Business Automation",
      "Workflow Automation",
      "AI Content Generation",
      "AI Integration",
      "Custom AI Tools",
      "AI-Powered Business Solutions",
    ],
  },
  {
    id: "crypto",
    code: "CATEGORY C",
    title: "Crypto & Web3 Development",
    subtitle:
      "Secure blockchain applications, wallets, token dashboards, staking, and exchange UIs.",
    href: "/crypto-web3",
    accent: "from-cyan-500 to-blue-700",
    items: [
      "Cryptocurrency Platforms",
      "Crypto Wallet Solutions",
      "Blockchain Applications",
      "Token Dashboard",
      "Staking Platforms",
      "Web3 Applications",
      "Crypto Exchange UI",
      "Investment Dashboard",
      "Web3 Ecosystem Development",
    ],
  },
  {
    id: "web",
    code: "CATEGORY D",
    title: "Website & Software Development",
    subtitle:
      "Corporate websites, e-commerce platforms, CRM/ERP systems, and custom SaaS applications.",
    href: "/web-development",
    accent: "from-sky-500 to-indigo-600",
    items: [
      "Business Websites",
      "MLM Websites",
      "E-Commerce Websites",
      "Landing Pages",
      "Custom Web Applications",
      "CRM Software",
      "ERP Software",
      "School Management Software",
      "Admin Dashboards",
      "Custom Software Development",
    ],
  },
  {
    id: "mobile",
    code: "CATEGORY E",
    title: "Mobile App Development",
    subtitle:
      "Native and cross-platform Android & iOS apps built for business and field operations.",
    href: "/mobile-app-development",
    accent: "from-teal-500 to-blue-600",
    items: [
      "Android Applications",
      "iOS Applications",
      "Business Mobile Apps",
      "MLM Applications",
      "E-Commerce Applications",
      "Custom Cross-Platform Applications",
    ],
  },
  {
    id: "gaming",
    code: "CATEGORY F",
    title: "Gaming & Entertainment",
    subtitle:
      "Multiplayer Ludo, skill gaming, tournament lobbies, and custom gaming platforms.",
    href: "/gaming-betting",
    accent: "from-blue-600 to-indigo-600",
    items: [
      "Gaming Applications",
      "Ludo Gaming Platforms",
      "Skill Gaming Platforms",
      "Tournament Platforms",
      "Gaming Web Applications",
      "Custom Gaming Software",
    ],
  },
  {
    id: "creative",
    code: "CATEGORY G",
    title: "Creative & Digital Marketing",
    subtitle:
      "Brand identity, pitch decks, video editing, social creatives, Meta Ads, and SEO growth.",
    href: "/services#creative",
    accent: "from-amber-500 to-orange-500",
    items: [
      "Logo Design",
      "Brand Identity",
      "Graphic Design",
      "Banner Design",
      "Poster Design",
      "Brochure Design",
      "PPT Design",
      "PDF Design",
      "Company Profile",
      "Product Catalog",
      "Video Editing",
      "Reels & Shorts",
      "Promotional Videos",
      "Motion Graphics",
      "Social Media Creatives",
      "Facebook Ads",
      "Instagram Ads",
      "Digital Marketing",
      "SEO",
      "Lead Generation",
    ],
  },
  {
    id: "programming",
    code: "CATEGORY H",
    title: "Programming & Technical Services",
    subtitle:
      "Java & Python backend engineering, APIs, databases, cloud hosting, and payment/WhatsApp APIs.",
    href: "/services#programming",
    accent: "from-emerald-500 to-cyan-600",
    items: [
      "Java Development",
      "Python Development",
      "API Integration",
      "Database Solutions",
      "Custom Technical Projects",
      "Domain Registration",
      "Hosting",
      "Server Setup",
      "Payment Gateway Integration",
      "WhatsApp Business Integration",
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

export interface MlmPlanCard {
  id: string;
  name: string;
  diagramType:
    | "binary"
    | "unilevel"
    | "matrix"
    | "roi"
    | "product"
    | "board"
    | "generation"
    | "hybrid"
    | "crypto";
  description: string;
  dashboardPreview: string;
  href: string;
}

export const mlmCompensationPlans: MlmPlanCard[] = [
  {
    id: "binary",
    name: "Binary Plan",
    diagramType: "binary",
    description:
      "Two-leg (Left & Right) structure with configurable pair matching, carry-forward, and daily/weekly capping.",
    dashboardPreview: "Left/Right Leg BV + Pair Matching Ledger",
    href: "/mlm-software",
  },
  {
    id: "unilevel",
    name: "Unilevel Plan",
    diagramType: "unilevel",
    description:
      "Unlimited direct frontline width with configurable multi-level percentage payouts and rank qualifiers.",
    dashboardPreview: "Level-Wise Commission Tree + Rank Tracker",
    href: "/mlm-software",
  },
  {
    id: "matrix",
    name: "Matrix Plan",
    diagramType: "matrix",
    description:
      "Fixed width & depth (e.g., 2x2, 3x3, 5x7) with automated forced-matrix spillover and level completion bonuses.",
    dashboardPreview: "Spillover Placement Grid + Level Bonus View",
    href: "/mlm-software",
  },
  {
    id: "roi",
    name: "ROI Plan",
    diagramType: "roi",
    description:
      "Automated daily, weekly, or monthly yield scheduling with maturity rules, compounding, and payout queues.",
    dashboardPreview: "Yield Schedule + Withdrawal Approval Queue",
    href: "/mlm-software",
  },
  {
    id: "product",
    name: "Product-Based Plan",
    diagramType: "product",
    description:
      "Integrated e-commerce store with BV/PV points, repurchase bonuses, franchise stock, and GST billing.",
    dashboardPreview: "Repurchase Store + Franchise Inventory",
    href: "/mlm-software",
  },
  {
    id: "board",
    name: "Board Plan",
    diagramType: "board",
    description:
      "Revolving matrix boards where qualified members cycle out to earn board bonuses and re-enter higher tiers.",
    dashboardPreview: "Board Cycling Tracker + Re-Entry Engine",
    href: "/mlm-software",
  },
  {
    id: "generation",
    name: "Generation Plan",
    diagramType: "generation",
    description:
      "Deep-rank leadership overrides and generation gap commissions designed for product-driven direct selling.",
    dashboardPreview: "Generation Override + Leadership Pool",
    href: "/mlm-software",
  },
  {
    id: "hybrid",
    name: "Hybrid Plan",
    diagramType: "hybrid",
    description:
      "Combine Binary, Unilevel, Repurchase, and Pool bonuses into one unified custom compensation engine.",
    dashboardPreview: "Multi-Plan Rule Builder + Unified Wallet",
    href: "/mlm-software",
  },
  {
    id: "crypto",
    name: "Crypto-Based Plan",
    diagramType: "crypto",
    description:
      "Web3-enabled network marketing with multi-chain wallet deposits, token rewards, and staking integrations.",
    dashboardPreview: "Web3 Wallet Connect + Token Payout Ledger",
    href: "/crypto-web3",
  },
];

export const whyParthCodex = [
  {
    title: "Proven Experience",
    desc: "Structured engineering workflows refined across business software, MLM, Web3, and AI deployments.",
  },
  {
    title: "Custom-Built Solutions",
    desc: "Tailored platforms engineered around your exact business logic—never generic templates.",
  },
  {
    title: "120+ Projects Delivered",
    desc: "Across software systems, websites, branding suites, pitch decks, and digital campaigns.",
  },
  {
    title: "Trusted by Global Brands",
    desc: "Partnering with ambitious businesses across fintech, wellness, direct selling, and technology.",
  },
  {
    title: "End-to-End Development",
    desc: "From strategy, UI/UX, and backend engineering to deployment, branding, and marketing.",
  },
  {
    title: "Expert Development Team",
    desc: "Full-stack TypeScript, Next.js, Python, Java, Web3, and AI automation specialists.",
  },
  {
    title: "Scalable Technology",
    desc: "Modular architectures designed for high concurrency, security, and fast performance.",
  },
  {
    title: "Dedicated Support",
    desc: "Post-launch maintenance, server monitoring, and responsive technical assistance.",
  },
];

export const developmentProcess = [
  {
    step: "01",
    title: "Consultation & Requirement",
    desc: "Deep-dive into your business model, compensation rules, and technical goals.",
  },
  {
    step: "02",
    title: "Planning & Strategy",
    desc: "Architecture blueprint, database schema, milestone plan, and stack selection.",
  },
  {
    step: "03",
    title: "UI/UX Design",
    desc: "Corporate SaaS and mobile-first interface prototypes aligned with your brand.",
  },
  {
    step: "04",
    title: "Development & Integration",
    desc: "Clean frontend, secure APIs, wallets, payment gateways, and AI workflows.",
  },
  {
    step: "05",
    title: "Testing & Quality Check",
    desc: "Security checks, payout accuracy verification, and responsive QA across devices.",
  },
  {
    step: "06",
    title: "Deployment",
    desc: "Production launch on cloud, VPS, or edge hosting with SSL and performance tuning.",
  },
  {
    step: "07",
    title: "Maintenance & Support",
    desc: "Ongoing monitoring, feature updates, and dedicated technical support.",
  },
];

export const allServiceOptions: string[] = [
  "MLM Software Development",
  "AI Solutions & Automation",
  "Crypto & Web3 Development",
  "Website & Software Development",
  "Mobile App Development",
  "Gaming & Entertainment",
  "Creative & Digital Marketing",
  "Programming & Technical Services",
];

export const projectBudgetOptions: string[] = [
  "Under ₹25,000 / $300",
  "₹25,000 – ₹75,000 ($300 – $900)",
  "₹75,000 – ₹2,00,000 ($900 – $2,400)",
  "₹2,00,000+ ($2,400+ Enterprise)",
  "Flexible / Need Consultation",
];
