import Link from "next/link";
import { CONTACT, type MockupKind } from "@/data/siteData";
import DeviceMockup from "@/components/DeviceMockup";

interface SolutionPageProps {
  badge: string;
  title: string;
  subtitle: string;
  mockupKind?: MockupKind;
  mockupTitle?: string;
  capabilities: { title: string; desc: string }[];
  deliverables: string[];
}

export default function SolutionPageTemplate({
  badge,
  title,
  subtitle,
  mockupKind,
  mockupTitle,
  capabilities,
  deliverables,
}: SolutionPageProps) {
  return (
    <div className="bg-[#04091A] text-slate-100">
      {/* Dark Hero */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-[#04091A] px-4 py-16 sm:px-6 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <div
            className={`grid items-center gap-10 ${
              mockupKind ? "lg:grid-cols-12" : "text-center"
            }`}
          >
            <div className={mockupKind ? "lg:col-span-7" : "mx-auto max-w-4xl"}>
              <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
                {badge}
              </span>
              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {title}
              </h1>
              <p
                className={`mt-4 text-base text-slate-300 sm:text-lg ${
                  mockupKind ? "max-w-2xl" : "mx-auto max-w-2xl"
                }`}
              >
                {subtitle}
              </p>
              <div
                className={`mt-8 flex flex-wrap gap-4 ${
                  mockupKind ? "" : "justify-center"
                }`}
              >
                <Link
                  href="/book-a-demo"
                  className="rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110"
                >
                  Book a Free Demo
                </Link>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-slate-700 bg-slate-900/70 px-7 py-3.5 text-sm font-bold text-white transition hover:border-cyan-400"
                >
                  WhatsApp: {CONTACT.phoneDisplay}
                </a>
              </div>
            </div>

            {mockupKind && (
              <div className="lg:col-span-5">
                <div className="glass-card rounded-3xl border border-slate-800 p-5 shadow-2xl">
                  <DeviceMockup
                    kind={mockupKind}
                    title={mockupTitle || title}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative bg-[#060D24] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Engineering Capabilities
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              Core Capabilities &amp; Architecture
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, idx) => (
              <div
                key={c.title}
                className="glass-card rounded-2xl border border-slate-800 p-6 transition hover:-translate-y-1 hover:border-cyan-500/50"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 text-xs font-extrabold text-white">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables & CTA */}
      <section className="border-t border-slate-800/80 bg-[#04091A] px-4 py-16 text-white sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              What You Get With{" "}
              <span className="text-cyan-400">PARTH CODEX</span>
            </h2>
            <ul className="mt-6 space-y-3">
              {deliverables.map((d) => (
                <li
                  key={d}
                  className="flex items-center gap-3 text-sm text-slate-200"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-300">
                    ✓
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card rounded-3xl border border-slate-800 p-8 text-center">
            <h3 className="text-xl font-bold text-white">
              Ready to Build Your Platform?
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Schedule a live walkthrough or talk directly with our engineering
              team.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/book-a-demo"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-xs font-bold text-white transition hover:brightness-110"
              >
                Book a Demo
              </Link>
              <a
                href={CONTACT.phoneHref}
                className="rounded-xl border border-slate-700 px-6 py-3 text-xs font-bold text-white transition hover:border-cyan-400"
              >
                Call {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
