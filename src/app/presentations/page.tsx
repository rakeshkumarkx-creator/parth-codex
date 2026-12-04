import type { Metadata } from "next";
import Link from "next/link";
import { assetPath } from "@/data/siteData";
import { getPublishedProjects } from "@/data/projects";

export const metadata: Metadata = {
  title:
    "Investor Decks & Business Plan PDFs | PARTH CODEX – AI & Software Agency",
  description:
    "Dedicated showcase of Investor Decks, Business Plan PDFs, and Corporate Presentations created by PARTH CODEX.",
};

export default function PresentationsPage() {
  const decks = getPublishedProjects().filter((p) => Boolean(p.pdfUrl));

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Dark Corporate Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04091A] via-[#091638] to-[#0B1D4A] py-16 text-white sm:py-20">
        <img
          src={assetPath("/assets/hero/corporate-office-bg.jpg")}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-luminosity"
        />
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
            Dedicated PDF Showcase
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Investor Decks &amp;{" "}
            <span className="text-cyan-400">Business Plan PDFs</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-200 sm:text-base">
            Each presentation below has its own dedicated card, full-page case
            study, rendered slide previews, and direct PDF viewer.
          </p>
        </div>
      </section>

      {/* Dedicated Cards Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {decks.map((deck) => (
            <article
              key={deck.slug}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl"
            >
              <div>
                <div className="relative bg-slate-950">
                  <img
                    src={assetPath(deck.thumbnail)}
                    alt={deck.name}
                    loading="lazy"
                    className="h-56 w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-slate-950/85 px-3 py-1 text-[11px] font-bold text-cyan-300">
                    {deck.category}
                  </span>
                </div>
                <div className="p-6">
                  <h2 className="text-lg font-extrabold text-slate-900">
                    {deck.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {deck.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-6 py-4">
                {deck.pdfUrl && (
                  <a
                    href={assetPath(deck.pdfUrl)}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                  >
                    Open PDF ↗
                  </a>
                )}
                <Link
                  href={`/portfolio/${deck.slug}`}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-600"
                >
                  Dedicated Page →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
