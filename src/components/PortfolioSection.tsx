"use client";

import Link from "next/link";
import { useState } from "react";
import {
  assetPath,
  portfolioCategories,
  portfolioItems,
} from "@/data/siteData";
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
      className="border-t border-slate-200 bg-slate-50 py-16 text-slate-900 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {showHeader && (
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-700">
              Editorial Case Showcase
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Our <span className="text-blue-600">Recent Work</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Large-format previews of our custom-engineered platforms across
              MLM, Crypto, Gaming, Betting, E-Commerce, Websites, Mobile Apps,
              and AI Solutions.
            </p>
          </div>
        )}

        {/* Category Filters */}
        <div
          className={`${showHeader ? "mt-10" : ""} flex flex-wrap justify-center gap-2`}
        >
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Large Editorial 2-Column Portfolio Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filtered.map((item, idx) => (
            <article
              key={item.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-500 hover:-translate-y-1.5 hover:border-blue-400 hover:shadow-2xl"
            >
              <div>
                <div className="relative overflow-hidden bg-[#04091A]">
                  {item.image ? (
                    <img
                      src={assetPath(item.image)}
                      alt={item.title}
                      className="h-64 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-72"
                    />
                  ) : (
                    <div className="p-6">
                      <DeviceMockup kind={item.kind} title={item.title} />
                    </div>
                  )}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full bg-slate-950/85 px-3 py-1 text-[11px] font-bold text-cyan-300 backdrop-blur-md">
                      {String(idx + 1).padStart(2, "0")} • {item.category}
                    </span>
                    <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold text-slate-800 backdrop-blur-md">
                      {item.label}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <h3 className="text-xl font-extrabold tracking-tight text-slate-900 transition group-hover:text-blue-600 sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-6 py-4 sm:px-7">
                <div className="flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/portfolio/${item.slug}`}
                  className="rounded-full bg-slate-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-blue-600"
                >
                  Explore Case →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
