import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  assetPath,
  CONTACT,
  featuredSolutions,
  getDemoProjectBySlug,
  portfolioItems,
} from "@/data/siteData";
import DeviceMockup from "@/components/DeviceMockup";

export async function generateStaticParams() {
  const slugs = new Set<string>([
    ...portfolioItems.map((p) => p.slug),
    ...featuredSolutions.map((f) => f.slug),
  ]);
  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getDemoProjectBySlug(slug);
  if (!project) {
    return { title: "Demo Not Found | PARTH CODEX" };
  }
  return {
    title: `${project.title} (${project.label}) | PARTH CODEX`,
    description: project.summary,
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getDemoProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="bg-[#04091A] text-slate-100">
      <section className="relative overflow-hidden border-b border-slate-800/80 py-14 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 hover:underline"
          >
            ← Back to Portfolio
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-blue-500/30 bg-blue-500/15 px-3 py-1 text-xs font-bold text-cyan-300">
                  {project.category}
                </span>
                <span className="rounded-full border border-purple-500/30 bg-purple-500/15 px-3 py-1 text-xs font-bold text-purple-300">
                  {project.label}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {project.title}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.summary}
              </p>

              <div className="mt-6">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Architecture &amp; Tech Stack
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/book-a-demo"
                  className="rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
                >
                  Request Live Walkthrough →
                </Link>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-bold text-white transition hover:border-cyan-400"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="glass-card neon-border-glow overflow-hidden rounded-3xl border border-cyan-500/25 p-4 shadow-2xl sm:p-6">
                {project.image ? (
                  <img
                    src={assetPath(project.image)}
                    alt={project.title}
                    className="w-full rounded-2xl object-cover"
                  />
                ) : (
                  <DeviceMockup kind={project.kind} title={project.title} />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="glass-card rounded-3xl border border-slate-800 p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Key Capabilities Included in This Demo
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {project.features.map((feat) => (
              <div
                key={feat}
                className="rounded-2xl border border-slate-800 bg-[#050B1F] p-5"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/20 text-xs font-bold text-cyan-300">
                  ✓
                </span>
                <p className="mt-3 text-sm font-bold text-white">{feat}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
