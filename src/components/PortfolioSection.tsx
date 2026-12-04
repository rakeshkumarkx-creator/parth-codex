"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { assetPath } from "@/data/siteData";
import {
  getPublishedProjects,
  REAL_PORTFOLIO_CATEGORIES,
  realProjects,
} from "@/data/projects";

export default function PortfolioSection({
  showHeader = true,
  limit,
}: {
  showHeader?: boolean;
  limit?: number;
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<string>("All Projects");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(limit ?? 6);
  const [lightboxSrc, setLightboxSrc] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const published = useMemo(() => getPublishedProjects(), []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return published.filter((item) => {
      const catMatch =
        selectedCategory === "All Projects" ||
        item.category === selectedCategory;
      const searchMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.technologies.some((t) => t.toLowerCase().includes(q));
      return catMatch && searchMatch;
    });
  }, [published, selectedCategory, searchQuery]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleItems.length < filtered.length;
  const unpublishedCount = realProjects.length - published.length;

  return (
    <section
      id="portfolio"
      className="border-t border-slate-200 bg-slate-50 py-16 text-slate-900 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {showHeader && (
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-700">
              Investor Decks &amp; Business Plan Presentations
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              OUR REAL PROJECTS –{" "}
              <span className="text-blue-600">120+ PROJECTS DELIVERED</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Verified screenshots, approved investor decks, business plans, and
              platform deliverables built by PARTH CODEX.
            </p>
          </div>
        )}

        {/* Search + Category Filters */}
        <div className={showHeader ? "mt-10" : ""}>
          <div className="mx-auto mb-6 max-w-md">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(6);
              }}
              placeholder="Search projects, investor decks, or categories..."
              aria-label="Search real projects"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-600"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {REAL_PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(6);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Published Real Projects Grid */}
        {visibleItems.length > 0 ? (
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <article
                key={item.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl"
              >
                <div>
                  <div className="relative overflow-hidden bg-slate-950">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxSrc({
                          src: assetPath(item.thumbnail),
                          title: item.name,
                        })
                      }
                      className="block w-full cursor-zoom-in text-left"
                      aria-label={`Preview ${item.name} image`}
                    >
                      <img
                        src={assetPath(item.thumbnail)}
                        alt={`${item.name} – ${item.category} by PARTH CODEX`}
                        loading="lazy"
                        className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </button>
                    <span className="absolute top-3 left-3 rounded-full bg-slate-950/85 px-3 py-1 text-[11px] font-bold text-cyan-300">
                      {item.category}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                      Verified Asset
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-blue-600">
                      {item.name}
                    </h3>
                    {item.description && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    )}
                    {item.technologies.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-6 py-4">
                  {item.pdfUrl ? (
                    <a
                      href={assetPath(item.pdfUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                    >
                      View PDF ↗
                    </a>
                  ) : item.projectUrl ? (
                    <a
                      href={item.projectUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
                    >
                      View Project ↗
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxSrc({
                          src: assetPath(item.thumbnail),
                          title: item.name,
                        })
                      }
                      className="cursor-pointer rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
                    >
                      Full Preview
                    </button>
                  )}
                  <Link
                    href={`/portfolio/${item.slug}`}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-600"
                  >
                    View Case Study →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-sm font-bold text-slate-800">
              Awaiting verified assets for this category.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Only projects with real screenshots or approved PDFs in{" "}
              <code>public/assets/portfolio/</code> are published here.
            </p>
          </div>
        )}

        {/* Load More / View All */}
        {limit && filtered.length > limit ? (
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              href="/portfolio"
              className="rounded-full bg-blue-600 px-6 py-3 text-xs font-bold text-white shadow-md transition hover:bg-blue-700"
            >
              View All {filtered.length} Projects →
            </Link>
            <Link
              href="/presentations"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-xs font-bold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
            >
              Open Dedicated PDF Decks Page →
            </Link>
          </div>
        ) : (
          hasMore && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 6)}
                className="cursor-pointer rounded-full border border-slate-300 bg-white px-6 py-3 text-xs font-bold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
              >
                Load More Projects
              </button>
            </div>
          )
        )}

        {/* Transparent CMS Status Notice */}
        {unpublishedCount > 0 && (
          <div className="mt-10 rounded-2xl border border-blue-200 bg-blue-50/70 px-5 py-4 text-center text-xs text-slate-700">
            <strong className="text-blue-800">
              Portfolio Asset Registry:
            </strong>{" "}
            {published.length} project published with verified PDF &amp;
            high-resolution visuals; {unpublishedCount} additional brand
            presentations &amp; platforms in <code>src/data/projects.ts</code>{" "}
            are marked <code>published: false</code> (awaiting source PDFs /
            screenshots).
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox Preview */}
      {lightboxSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxSrc.title}
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 p-3 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between px-2">
              <span className="text-xs font-bold text-white">
                {lightboxSrc.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxSrc(null)}
                className="cursor-pointer rounded-lg bg-slate-800 px-3 py-1 text-xs font-bold text-slate-200 hover:bg-slate-700"
              >
                Close ✕
              </button>
            </div>
            <img
              src={lightboxSrc.src}
              alt={lightboxSrc.title}
              className="max-h-[78vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
