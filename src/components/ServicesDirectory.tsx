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
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
              : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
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
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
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
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
              <div>
                <span
                  className={`inline-block h-1.5 w-14 rounded-full bg-gradient-to-r ${cat.accent}`}
                />
                <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                  {cat.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{cat.subtitle}</p>
              </div>
              <div className="flex gap-2.5">
                <Link
                  href={cat.href}
                  className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                >
                  Dedicated Page →
                </Link>
                <Link
                  href="/book-a-demo"
                  className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-600"
                >
                  Book Demo
                </Link>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition hover:border-blue-300 hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-700">
                      ✓
                    </span>
                    <span className="text-sm font-bold text-slate-800">
                      {item}
                    </span>
                  </div>
                  <Link
                    href="/book-a-demo"
                    className="shrink-0 text-[11px] font-bold text-blue-600 hover:underline"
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
