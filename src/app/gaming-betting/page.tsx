import type { Metadata } from "next";
import SolutionPageTemplate from "@/components/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "Gaming & Betting Solutions | PARTH CODEX – Software Solutions",
  description:
    "Gaming Applications, Ludo Gaming Platforms, Custom Gaming Software & Compliant Betting Platform Development where legally permitted.",
};

export default function GamingBettingPage() {
  return (
    <SolutionPageTemplate
      badge="Gaming & Entertainment"
      title="Multiplayer Gaming Apps & Compliant Betting Platforms"
      subtitle="Real-time Ludo platforms, multiplayer gaming lobbies, tournament engines, and compliant betting software built strictly where legally permitted."
      mockupKind="gaming-betting"
      mockupTitle="Gaming & Arena Platform"
      capabilities={[
        {
          title: "Ludo Gaming Platforms",
          desc: "Smooth 2-player and 4-player real-time Ludo rooms, private tables, tournaments, and instant wallet settlement.",
        },
        {
          title: "Gaming Applications",
          desc: "Engaging mobile and web casual/skill-based games with low-latency WebSocket matchmaking.",
        },
        {
          title: "Custom Gaming Software",
          desc: "Tailored game lobbies, leaderboards, referral bonuses, anti-cheat validation, and admin controls.",
        },
        {
          title: "Betting Platform Development",
          desc: "Configurable odds engines and sports/fantasy modules developed strictly for jurisdictions where legally permitted.",
        },
        {
          title: "Wallet & Payment Integration",
          desc: "Instant deposit, withdrawal queue, bonus wallet, and automated commission/rake management.",
        },
        {
          title: "Geo-Compliance & KYC Controls",
          desc: "Region-gating, age verification, responsible gaming limits, and detailed audit logs.",
        },
      ]}
      deliverables={[
        "Real-Time Multiplayer Game Lobby (Web & Mobile)",
        "WebSocket Matchmaking & Anti-Cheat Engine",
        "Instant Wallet, Deposit & Withdrawal Module",
        "Super Admin Risk & Tournament Control Panel",
        "Jurisdiction & KYC Compliance Controls",
        "Scalable Cloud Deployment & Support",
      ]}
    />
  );
}
