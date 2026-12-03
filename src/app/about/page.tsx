import type { Metadata } from "next";
import Link from "next/link";
import { assetPath, CONTACT, whyParthCodex, workingProcess } from "@/data/siteData";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us | PARTH CODEX – Software Solutions",
  description:
    "Learn about PARTH CODEX – Software Solutions, our engineering standards, CEO vision, and end-to-end technology delivery.",
};

export default function AboutPage() {
  return (
    <div className="bg-white text-slate-900">
      {/* Dark Navy Corporate Hero with Large CEO Photo */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04091A] via-[#091638] to-[#0B1D4A] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <span className="animate-fade-up inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
              About PARTH CODEX
            </span>
            <h1 className="animate-fade-up-delay-1 mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Engineering Modern Platforms for{" "}
              <span className="text-cyan-400">Ambitious Businesses</span>
            </h1>
            <p className="animate-fade-up-delay-2 mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
              PARTH CODEX – Software Solutions is a full-cycle software
              development and AI digital agency. We specialize in custom MLM &amp;
              direct selling engines, AI automation workflows, high-converting
              websites, mobile applications, Crypto &amp; Web3 platforms, and
              interactive gaming software.
            </p>
            <p className="animate-fade-up-delay-2 mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Instead of relying on rigid templates, we architect every solution
              from the ground up—combining clean UI/UX, secure backend
              engineering, and mobile-first responsiveness.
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
                src={assetPath("/images/founder.png")}
                alt="Founder & CEO at PARTH CODEX Software Solutions"
                className="animate-float-slow mx-auto h-80 w-auto object-contain object-bottom sm:h-[430px]"
              />
              <div className="border-t border-white/15 bg-[#04091A]/80 px-4 py-4">
                <p className="text-sm font-extrabold text-white">
                  Founder &amp; CEO • PARTH CODEX – Software Solutions
                </p>
                <p className="mt-1 text-xs text-cyan-300">
                  Custom Software • AI Automation • Web3 • Mobile
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why PARTH CODEX */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Why Businesses Choose{" "}
              <span className="text-blue-600">PARTH CODEX</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyParthCodex.map((item, idx) => (
              <Reveal key={item.title} delayMs={(idx % 4) * 60}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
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

      {/* Working Process */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Our 6-Step <span className="text-blue-600">Engineering Process</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workingProcess.map((step, idx) => (
              <Reveal key={step.step} delayMs={(idx % 3) * 70}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-md">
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
