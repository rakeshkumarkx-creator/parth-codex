import Link from "next/link";
import { CONTACT, type MockupKind } from "@/data/siteData";
import DeviceMockup from "@/components/DeviceMockup";
import Reveal from "@/components/Reveal";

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
    <div className="bg-white text-slate-900">
      {/* Dark Navy Corporate Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04091A] via-[#091638] to-[#0B1D4A] px-4 py-16 text-white sm:px-6 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-6xl">
          <div
            className={`grid items-center gap-10 ${
              mockupKind ? "lg:grid-cols-12" : "text-center"
            }`}
          >
            <div className={mockupKind ? "min-w-0 lg:col-span-7" : "mx-auto max-w-4xl"}>
              <span className="animate-fade-up inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
                {badge}
              </span>
              <h1 className="animate-fade-up-delay-1 mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {title}
              </h1>
              <p
                className={`animate-fade-up-delay-2 mt-4 text-base text-slate-200 sm:text-lg ${
                  mockupKind ? "max-w-2xl" : "mx-auto max-w-2xl"
                }`}
              >
                {subtitle}
              </p>
              <div
                className={`animate-fade-up-delay-3 mt-8 flex flex-wrap gap-3.5 ${
                  mockupKind ? "" : "justify-center"
                }`}
              >
                <Link
                  href="/book-a-demo"
                  className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
                >
                  Book a Free Demo →
                </Link>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  WhatsApp: {CONTACT.phoneDisplay}
                </a>
              </div>
            </div>

            {mockupKind && (
              <div className="animate-fade-up-delay-2 min-w-0 lg:col-span-5">
                <div className="rounded-3xl border border-white/15 bg-[#060E2B] p-5 shadow-2xl">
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

      {/* Clean White Corporate Capabilities */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Engineering Capabilities
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Core Capabilities &amp; Architecture
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, idx) => (
              <Reveal key={c.title} delayMs={(idx % 3) * 70}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-xs font-extrabold text-white">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {c.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Navy CTA & Deliverables */}
      <section className="bg-white px-4 py-16 sm:px-6">
        <Reveal className="mx-auto grid max-w-6xl items-center gap-10 rounded-3xl bg-gradient-to-br from-[#04091A] via-[#0B1C48] to-[#13296B] p-8 text-white shadow-2xl sm:p-12 lg:grid-cols-2">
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
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-300">
                    ✓
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/10 p-8 text-center backdrop-blur-md">
            <h3 className="text-xl font-bold text-white">
              Ready to Build Your Platform?
            </h3>
            <p className="mt-2 text-sm text-slate-200">
              Schedule a live walkthrough or talk directly with our engineering
              team.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/book-a-demo"
                className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-xs font-extrabold text-slate-950 transition hover:brightness-110"
              >
                Book a Demo
              </Link>
              <a
                href={CONTACT.phoneHref}
                className="rounded-full border border-white/25 px-6 py-3 text-xs font-bold text-white transition hover:border-cyan-400"
              >
                Call {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
