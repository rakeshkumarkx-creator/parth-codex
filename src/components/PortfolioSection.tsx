"use client";

import Link from "next/link";
import { useState } from "react";
import { assetPath, portfolioCategories, portfolioItems } from "@/data/siteData";
import DeviceMockup from "@/components/DeviceMockup";

export default function PortfolioSection({
  showHeader = true,
}: {
  showHeader?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<string>("All Projects");

  const filtered =
    selectedCategory === "All Projects"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="portfolio"
      className="relative border-t border-cyan-500/20 bg-neon-mesh py-20 text-slate-100"
    >
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {showHeader && (
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.2)]">
              Our Portfolio
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Explore Our Software &amp;{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Platform Showcase
              </span>
            </h2>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              Browse our custom-engineered solutions across MLM, Crypto, Gaming,
              Betting, E-Commerce, Websites, Mobile Apps, and AI Solutions.
            </p>
          </div>
        )}

        {/* Category Filters */}
        <div
          className={`${showHeader ? "mt-8" : ""} flex flex-wrap justify-center gap-2`}
        >
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-bold transition sm:px-4 sm:py-2 sm:text-xs ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 text-white shadow-[0_0_20px_rgba(34,211,238,0.35)]"
                  : "border border-cyan-500/25 bg-[#081230]/80 text-slate-300 hover:border-cyan-400/60 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <div
              key={item.slug}
              className="glass-card neon-border-glow group flex flex-col justify-between rounded-3xl border border-cyan-500/20 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-blue-500/40 bg-blue-500/15 px-3 py-1 text-[11px] font-bold text-cyan-300">
                    {item.category}
                  </span>
                  <span className="rounded-full border border-purple-500/35 bg-purple-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-purple-300">
                    {item.label}
                  </span>
                </div>

                <div className="overflow-hidden rounded-2xl border border-cyan-500/20 bg-[#04091A]">
                  {item.image ? (
                    <img
                      src={assetPath(item.image)}
                      alt={item.title}
                      className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="p-4">
                      <DeviceMockup kind={item.kind} title={item.title} />
                    </div>
                  )}
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-white transition group-hover:text-cyan-300">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-cyan-500/15 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.techStack.slice(0, 2).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 text-[10px] font-semibold text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/portfolio/${item.slug}`}
                  className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-cyan-500/20 transition hover:brightness-110"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
