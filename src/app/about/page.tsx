import type { Metadata } from "next";
import Link from "next/link";
import {
  assetPath,
  CONTACT,
  developmentProcess,
  whyParthCodex,
} from "@/data/siteData";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us | PARTH CODEX – AI & Software Agency",
  description:
    "PARTH CODEX is an AI and Software Agency focused on building custom digital platforms, scalable business software, AI automation systems and creative technology solutions.",
};

const aboutPillars = [
  {
    title: "Our Mission",
    desc: "To empower ambitious businesses with reliable, custom-engineered software, intelligent AI automation, and scalable digital platforms.",
  },
  {
    title: "Our Vision",
    desc: "To become a trusted global technology partner for modern enterprises across Direct Selling, AI, Web3, E-Commerce, and Mobile.",
  },
  {
    title: "Our Expertise",
    desc: "Full-stack TypeScript/Next.js, Python, Java, MLM compensation engines, AI agents & voice assistants, Web3 wallets, and brand design.",
  },
  {
    title: "Our Approach",
    desc: "Clean architecture, transparent milestone delivery, mobile-first UI/UX, and security-first engineering—never cookie-cutter templates.",
  },
  {
    title: "Our Commitment",
    desc: "On-time delivery, honest communication, verifiable technical quality, and dedicated post-launch support.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-slate-900">
      {/* Dark Navy Corporate Hero with Founder Photo */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04091A] via-[#091638] to-[#0B1D4A] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <span className="animate-fade-up inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
              About PARTH CODEX
            </span>
            <h1 className="animate-fade-up-delay-1 mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              PARTH CODEX –{" "}
              <span className="text-cyan-400">AI &amp; Software Agency</span>
            </h1>
            <p className="animate-fade-up-delay-2 mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
              PARTH CODEX is an AI and Software Agency focused on building
              custom digital platforms, scalable business software, AI
              automation systems and creative technology solutions.
            </p>
            <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/book-a-demo"
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
              >
                Book a Free Demo →
              </Link>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                WhatsApp: {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="animate-fade-up-delay-2 min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-b from-white/10 via-blue-950/40 to-[#04091A]/90 p-6 pb-0 text-center shadow-2xl backdrop-blur-md">
              <img
                src={assetPath("/assets/founder/founder.png")}
                alt="Founder at PARTH CODEX AI & Software Agency"
                className="mx-auto h-80 w-auto object-contain object-bottom sm:h-[420px]"
              />
              <div className="border-t border-white/15 bg-[#04091A]/80 px-4 py-4">
                <p className="text-sm font-extrabold text-white">
                  PARTH CODEX – AI &amp; Software Agency
                </p>
                <p className="mt-1 text-xs text-cyan-300">
                  BUILD. AUTOMATE. SCALE YOUR BUSINESS WITH TECHNOLOGY.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Expertise, Approach, Commitment */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Who We Are &amp; <span className="text-blue-600">How We Work</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {aboutPillars.map((p, idx) => (
              <Reveal key={p.title} delayMs={idx * 60}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-blue-300 hover:bg-white hover:shadow-md">
                  <span className="inline-block rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-extrabold text-white">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-slate-900">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why PARTH CODEX */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Why Choose <span className="text-blue-600">PARTH CODEX?</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyParthCodex.map((item, idx) => (
              <Reveal key={item.title} delayMs={(idx % 4) * 60}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-xs font-extrabold text-blue-600">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7-Step Development Process */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Our 7-Step <span className="text-blue-600">Development Process</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {developmentProcess.map((step, idx) => (
              <Reveal key={step.step} delayMs={(idx % 4) * 60}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                  <span className="rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-extrabold text-white">
                    {step.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
