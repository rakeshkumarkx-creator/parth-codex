import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { assetPath, CONTACT } from "@/data/siteData";
import { getProjectBySlug, getPublishedProjects } from "@/data/projects";

export async function generateStaticParams() {
  return getPublishedProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found | PARTH CODEX" };
  }
  return {
    title: `${project.name} – Case Study | PARTH CODEX`,
    description:
      project.description ||
      `${project.name} (${project.category}) by PARTH CODEX.`,
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="bg-white text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04091A] via-[#091638] to-[#0B1D4A] py-14 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-bold text-cyan-300 hover:underline"
          >
            ← Back to Portfolio
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-300">
                {project.category}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {project.name}
              </h1>
              {project.description && (
                <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {project.description}
                </p>
              )}

              {project.technologies.length > 0 && (
                <div className="mt-6">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Technologies &amp; Deliverables
                  </h2>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3.5">
                {project.pdfUrl && (
                  <a
                    href={assetPath(project.pdfUrl)}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
                  >
                    View Presentation PDF ↗
                  </a>
                )}
                {project.projectUrl && (
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110"
                  >
                    Visit Live Project ↗
                  </a>
                )}
                <Link
                  href="/book-a-demo"
                  className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
                >
                  Request Similar Solution →
                </Link>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/25 px-6 py-3 text-sm font-bold text-white transition hover:border-cyan-400"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl">
                <img
                  src={assetPath(project.thumbnail)}
                  alt={project.name}
                  className="w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {project.gallery.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Rendered Slide &amp; Asset Previews
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {project.gallery.map((imgSrc, i) => (
              <div
                key={imgSrc}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm"
              >
                <img
                  src={assetPath(imgSrc)}
                  alt={`${project.name} page ${i + 1}`}
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {project.pdfUrl && (
        <section className="border-t border-slate-200 bg-slate-50 py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Interactive PDF Document
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Browse the presentation directly or open/download the full PDF.
                </p>
              </div>
              <div className="flex gap-3">
                <a
                  href={assetPath(project.pdfUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-700"
                >
                  Open Full PDF ↗
                </a>
                <a
                  href={assetPath(project.pdfUrl)}
                  download
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:border-blue-600"
                >
                  Download PDF
                </a>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
              <iframe
                src={assetPath(project.pdfUrl)}
                title={`${project.name} PDF Viewer`}
                className="h-[540px] w-full sm:h-[680px]"
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
