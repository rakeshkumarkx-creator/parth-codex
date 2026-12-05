import type { Metadata } from "next";
import PortfolioSection from "@/components/PortfolioSection";
import { pageMetadata } from "@/data/seo";

export const metadata: Metadata = pageMetadata({
  path: "/portfolio/",
  title: "Software Development Portfolio | PARTH CODEX",
  description:
    "Explore selected software, MLM platform, website, mobile app and digital product work by PARTH CODEX.",
});

export default function PortfolioPage() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04091A] via-[#091638] to-[#0B1D4A] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
            Verified Work Archive
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            OUR REAL PROJECTS –{" "}
            <span className="text-cyan-400">SELECTED WORK</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-200 sm:text-base">
            A showcase of real platforms, websites, applications, dashboards,
            presentations, branding and digital solutions developed by PARTH
            CODEX.
          </p>
        </div>
      </section>

      <PortfolioSection showHeader={false} />
    </div>
  );
}
