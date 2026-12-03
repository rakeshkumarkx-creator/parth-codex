export interface TrustedBrand {
  id: string;
  name: string;
  sector: string;
  logo?: string;
}

export const trustedBrands: TrustedBrand[] = [
  { id: "aurex", name: "AUREX CAPITAL", sector: "Capital & Events" },
  { id: "nexora", name: "NEXORA AI", sector: "AI & Automation" },
  { id: "voltera", name: "VOLTERA GLOBAL", sector: "Digital Platforms" },
  { id: "aureus", name: "AUREUS GLOBAL VENTURES", sector: "Global Ventures" },
  { id: "eyenex", name: "EYENEX", sector: "Technology & Media" },
  { id: "rmg", name: "RMG FUTURE", sector: "Business Network" },
  { id: "safal", name: "SAFAL AYURVEDA", sector: "Wellness & Products" },
  { id: "sadguru", name: "SADGURU DIAMONDS WORLD", sector: "Luxury & Commerce" },
  { id: "alpha-one", name: "ALPHA ONE WEB3", sector: "Web3 & Blockchain" },
  { id: "versus", name: "VERSUS GLOBAL", sector: "Enterprise Systems" },
  { id: "zino", name: "ZINO CAPITAL", sector: "Fintech & Web3" },
  { id: "sky-reach", name: "SKY REACH CAPITALS", sector: "Global Capitals" },
  { id: "brighttej", name: "BRIGHTTEJ", sector: "Corporate & Training" },
  { id: "vana-vita", name: "VANA VITA", sector: "Wellness & E-Commerce" },
  { id: "extreme", name: "EXTREME", sector: "Digital & Branding" },
];
