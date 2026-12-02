"use client";

import Link from "next/link";
import { useState } from "react";
import { serviceCategories } from "@/data/siteData";

export default function ServicesDirectory() {
  const [activeId, setActiveId] = useState<string>("all");

  const filtered =
    activeId === "all"
      ? serviceCategories
      : serviceCategories.filter((c) => c.id === activeId);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setActiveId("all")}
          className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
            activeId === "all"
              ? "bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 text-white shadow-lg"
              : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-500/40"
          }`}
        >
          All Categories ({serviceCategories.length})
        </button>
        {serviceCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveId(cat.id)}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
              activeId === cat.id
                ? "bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 text-white shadow-lg"
                : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-500/40"
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Category Sections with Individual Service Cards */}
      <div className="mt-12 space-y-10">
        {filtered.map((cat) => (
          <div
            key={cat.id}
            id={cat.id}
            className="glass-card rounded-3xl border border-slate-800 p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center">
              <div>
                <span
                  className={`inline-block h-1.5 w-14 rounded-full bg-gradient-to-r ${cat.accent}`}
                />
                <h2 className="mt-2 text-2xl font-extrabold text-white">
                  {cat.title}
                </h2>
                <p className="mt-1 text-sm text-slate-400">{cat.subtitle}</p>
              </div>
              <div className="flex gap-2.5">
                <Link
                  href={cat.href}
                  className="rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-xs font-bold text-cyan-300 transition hover:border-cyan-400"
                >
                  Dedicated Page →
                </Link>
                <Link
                  href="/book-a-demo"
                  className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-xs font-bold text-white transition hover:brightness-110"
                >
                  Book Demo
                </Link>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800/90 bg-[#050B1F]/90 p-4 transition hover:border-cyan-500/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-xs font-bold text-cyan-300">
                      ✓
                    </span>
                    <span className="text-sm font-bold text-slate-100">
                      {item}
                    </span>
                  </div>
                  <Link
                    href="/book-a-demo"
                    className="shrink-0 text-[11px] font-bold text-cyan-400 hover:underline"
                  >
                    Enquire
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
