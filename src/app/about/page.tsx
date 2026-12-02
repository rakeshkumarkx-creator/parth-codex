import type { Metadata } from "next";
import Link from "next/link";
import { assetPath, CONTACT, whyParthCodex, workingProcess } from "@/data/siteData";

export const metadata: Metadata = {
  title: "About Us | PARTH CODEX – Software Solutions",
  description:
    "Learn about PARTH CODEX – Software Solutions, our engineering standards, founder vision, and end-to-end technology delivery.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#04091A] text-slate-100">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800/80 py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
              About PARTH CODEX
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Engineering Modern Platforms for{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Ambitious Businesses
              </span>
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
              PARTH CODEX – Software Solutions is a full-cycle software
              development and AI digital agency. We specialize in custom MLM &amp;
              direct selling engines, AI automation workflows, high-converting
              websites, mobile applications, Crypto &amp; Web3 platforms, and
              interactive gaming software.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              Instead of relying on rigid templates, we architect every solution
              from the ground up—combining clean UI/UX, secure backend
              engineering, and mobile-first responsiveness.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/book-a-demo"
                className="rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
              >
                Book a Free Demo
              </Link>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-bold text-white transition hover:border-cyan-400"
              >
                WhatsApp: {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-card overflow-hidden rounded-3xl border border-slate-800 p-6 text-center">
              <img
                src={assetPath("/images/founder.png")}
                alt="Founder at PARTH CODEX Software Solutions"
                className="mx-auto h-72 w-auto object-contain sm:h-80"
              />
              <div className="mt-4 border-t border-slate-800 pt-4">
                <p className="text-sm font-extrabold text-white">
                  PARTH CODEX – Software Solutions
                </p>
                <p className="mt-1 text-xs text-cyan-400">
                  Custom Software • AI Automation • Web3 • Mobile
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why PARTH CODEX */}
      <section className="border-b border-slate-800/80 bg-[#060D24] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-extrabold text-white sm:text-3xl">
            Why Businesses Choose PARTH CODEX
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyParthCodex.map((item, idx) => (
              <div
                key={item.title}
                className="glass-card rounded-2xl border border-slate-800 p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/20 text-xs font-extrabold text-cyan-300">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Process */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-extrabold text-white sm:text-3xl">
            Our 6-Step Engineering Process
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workingProcess.map((step) => (
              <div
                key={step.step}
                className="glass-card rounded-2xl border border-slate-800 p-6"
              >
                <span className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-2.5 py-1 text-xs font-extrabold text-white">
                  {step.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
