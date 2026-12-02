import type { Metadata } from "next";
import PortfolioSection from "@/components/PortfolioSection";

export const metadata: Metadata = {
  title: "Portfolio & Demos | PARTH CODEX – Software Solutions",
  description:
    "Explore clearly labelled demo projects across MLM Software, Crypto & Web3, Gaming, Betting, E-Commerce, Websites, Mobile Apps, and AI Solutions.",
};

export default function PortfolioPage() {
  return (
    <div className="bg-[#04091A] text-slate-100">
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
            Interactive Demo Portfolio
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Platform Demos &amp;{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Architecture Showcases
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
            Every item below is a clearly labelled interactive demo showcase
            built by PARTH CODEX to demonstrate our UI/UX, dashboard logic, and
            system architecture.
          </p>
        </div>
      </section>

      <PortfolioSection showHeader={false} />
    </div>
  );
}
