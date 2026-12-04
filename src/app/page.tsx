import Link from "next/link";
import {
  assetPath,
  CONTACT,
  developmentProcess,
  mlmCompensationPlans,
  serviceCategories,
  whyParthCodex,
} from "@/data/siteData";
import DeviceMockup from "@/components/DeviceMockup";
import LogoMarquee from "@/components/LogoMarquee";
import MlmPlanDiagram from "@/components/MlmPlanDiagram";
import PortfolioSection from "@/components/PortfolioSection";
import Reveal from "@/components/Reveal";

export default function HomePage() {
  return (
    <div className="bg-white text-slate-900">
      {/* 1. HERO SECTION WITH CORPORATE OFFICE BACKDROP */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04091A] via-[#091638] to-[#0B1D4A] pt-8 pb-20 text-white sm:pt-14 sm:pb-28">
        <img
          src={assetPath("/assets/hero/corporate-office-bg.jpg")}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-luminosity"
        />
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55" />
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="min-w-0 lg:col-span-6">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-cyan-300 sm:text-xs">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              PARTH CODEX • AI &amp; SOFTWARE AGENCY
            </div>

            <h1 className="animate-fade-up-delay-1 mt-4 text-3xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.15rem]">
              BUILD. AUTOMATE. SCALE YOUR BUSINESS{" "}
              <span className="text-cyan-400">WITH TECHNOLOGY.</span>
            </h1>

            <p className="animate-fade-up-delay-2 mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base lg:text-lg">
              From MLM Software to AI Automation, Web Development, Crypto
              Platforms and Complete Digital Solutions — We Build Technology for
              Modern Businesses.
            </p>

            {/* Highlight Services */}
            <ul className="animate-fade-up-delay-2 mt-5 grid gap-2 text-xs font-semibold text-slate-200 sm:grid-cols-2 sm:text-sm">
              {[
                "MLM & Direct Selling Software",
                "AI Automation & Digital Agency",
                "Website & Mobile App Development",
                "Crypto, Web3 & Gaming Platforms",
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[11px] font-bold text-emerald-400">
                    ✓
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {/* Buttons */}
            <div className="animate-fade-up-delay-3 mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/book-a-demo"
                className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110 sm:w-auto"
              >
                Book a Free Demo →
              </Link>
              <Link
                href="/services"
                className="w-full rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-center text-sm font-bold text-white transition hover:bg-white/20 sm:w-auto"
              >
                Explore Our Services
              </Link>
              <Link
                href="/portfolio"
                className="w-full rounded-xl border border-cyan-400/40 bg-[#050C24]/70 px-6 py-3.5 text-center text-sm font-bold text-cyan-300 transition hover:bg-cyan-500/15 sm:w-auto"
              >
                View Our Portfolio
              </Link>
            </div>
          </div>

          {/* Right Visual: Founder + Laptop/Code + Dashboard + Mobile */}
          <div className="animate-fade-up-delay-2 relative min-w-0 lg:col-span-6">
            <div className="relative mx-auto max-w-lg rounded-2xl border border-white/15 bg-[#060E2B]/90 p-4 shadow-2xl">
              {/* Top Code Header */}
              <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-bold text-cyan-300">
                <span>PARTH CODEX • ENGINEERING STUDIO</span>
                <span className="rounded-md bg-blue-600/30 px-2 py-0.5 text-[10px] text-cyan-200">
                  120+ Projects Delivered
                </span>
              </div>

              {/* Code Snippet */}
              <pre className="mb-3 overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-800 bg-[#04091A] p-3 font-mono text-[10px] leading-relaxed text-slate-300">
                <code>
                  <span className="text-cyan-400">const</span> platform ={" "}
                  <span className="text-blue-400">buildEnterprise</span>({"{"}{" "}
                  mlm: <span className="text-emerald-400">true</span>, aiAgents:{" "}
                  <span className="text-emerald-400">true</span>, web3:{" "}
                  <span className="text-emerald-400">true</span> {"}"});
                </code>
              </pre>

              {/* Founder Image */}
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-b from-blue-950/50 to-[#04091A] pt-3">
                <img
                  src={assetPath("/assets/founder/founder.png")}
                  alt="Founder at PARTH CODEX AI & Software Agency working on laptop"
                  className="mx-auto h-72 w-auto object-contain object-bottom sm:h-88"
                />
                <div className="absolute right-3 bottom-3 hidden w-44 rounded-xl border border-cyan-500/30 bg-[#04091A]/90 p-2 shadow-xl sm:block">
                  <DeviceMockup kind="mlm-dashboard" title="Live UI" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING QUICK SERVICES STRIP */}
      <Reveal className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:grid-cols-4 lg:grid-cols-8">
          {serviceCategories.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="flex flex-col items-center justify-center rounded-xl bg-slate-50 p-3 text-center transition hover:bg-blue-50 hover:text-blue-700"
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${cat.accent} text-[10px] font-extrabold text-white`}
              >
                {cat.code.replace("CATEGORY ", "")}
              </span>
              <span className="mt-2 text-[11px] font-bold leading-tight text-slate-800">
                {cat.title.split(" ")[0]} {cat.title.split(" ")[1]}
              </span>
            </Link>
          ))}
        </div>
      </Reveal>

      {/* 2. TRUSTED BY BUSINESSES WORLDWIDE (ANIMATED LOGO MARQUEE) */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Global Partnerships
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              TRUSTED BY{" "}
              <span className="text-blue-600">BUSINESSES WORLDWIDE</span>
            </h2>
          </Reveal>

          <LogoMarquee />
        </div>
      </section>

      {/* 3. COMPLETE SERVICES DIRECTORY (CATEGORIES A–H) */}
      <section
        id="services"
        className="relative overflow-hidden border-y border-cyan-500/20 bg-gradient-to-b from-[#04091A] via-[#07112E] to-[#050C24] py-16 text-white sm:py-24"
      >
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cyan-300">
              Complete Services Directory
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              End-to-End{" "}
              <span className="text-cyan-400">Agency Services</span>
            </h2>
            <p className="mt-2.5 text-sm text-slate-300 sm:text-base">
              Eight specialized engineering, AI automation, Web3, and creative
              divisions built for scale.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {serviceCategories.map((cat) => (
              <div
                key={cat.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#0A1536]/90 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-cyan-500/10"
              >
                <div>
                  <div className={`h-1.5 w-full bg-gradient-to-r ${cat.accent}`} />
                  <div className="p-6">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${cat.accent} text-xs font-extrabold text-white shadow-lg`}
                      >
                        {cat.code.replace("CATEGORY ", "")}
                      </span>
                      <div>
                        <span className="inline-block rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                          {cat.code} • {cat.items.length} Services
                        </span>
                        <h3 className="mt-1.5 text-lg font-extrabold text-white transition group-hover:text-cyan-300">
                          {cat.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {cat.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {cat.items.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#050C22] px-3 py-1.5 text-xs font-semibold text-slate-200 transition group-hover:border-cyan-500/30"
                        >
                          <span className="text-[10px] font-bold text-cyan-400">
                            ✓
                          </span>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800/90 bg-[#060E28] px-6 py-3.5">
                  <Link
                    href={cat.href}
                    className="text-xs font-bold text-cyan-300 hover:underline"
                  >
                    Explore {cat.title} →
                  </Link>
                  <Link
                    href="/book-a-demo"
                    className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:brightness-110"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MLM BUSINESS SOLUTIONS (9 COMPENSATION PLANS) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              MLM Business Solutions
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              ALL MLM COMPENSATION PLANS –{" "}
              <span className="text-blue-600">FULLY CUSTOMIZABLE</span>
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Configurable payout engines built to match your exact direct
              selling business rules.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mlmCompensationPlans.map((plan, idx) => (
              <div
                key={plan.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl"
              >
                <div className="p-5">
                  <MlmPlanDiagram type={plan.diagramType} />
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-blue-700">
                      {plan.name}
                    </h3>
                    <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                      Plan {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {plan.description}
                  </p>
                  <p className="mt-3 rounded-lg border border-blue-100 bg-blue-50/60 px-3 py-2 text-[11px] font-semibold text-blue-900">
                    {plan.dashboardPreview}
                  </p>
                </div>

                <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3.5">
                  <Link
                    href={plan.href}
                    className="block rounded-xl bg-gradient-to-r from-[#04091A] to-blue-700 py-2.5 text-center text-xs font-bold text-white transition hover:brightness-110"
                  >
                    Explore Solution →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. REAL PROJECT PORTFOLIO (Curated Preview on Home -> Full Grid on /portfolio & /presentations) */}
      <PortfolioSection limit={3} />

      {/* 6. WHY CHOOSE PARTH CODEX */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Why Choose <span className="text-blue-600">PARTH CODEX?</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyParthCodex.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-blue-300 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-xs font-extrabold text-white">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-3.5 text-base font-extrabold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 7-STEP DEVELOPMENT PROCESS */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our Development <span className="text-blue-600">Process</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-7">
            {developmentProcess.map((p) => (
              <div
                key={p.step}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-extrabold text-white">
                  {p.step}
                </span>
                <h3 className="mt-3 text-sm font-extrabold text-slate-900">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BOOK A DEMO CTA */}
      <section className="bg-white px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-gradient-to-br from-[#04091A] via-[#0B1C48] to-[#13296B] px-6 py-12 text-center text-white shadow-2xl sm:px-12">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">
            PARTH CODEX – AI &amp; SOFTWARE AGENCY
          </p>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">
            READY TO BUILD YOUR NEXT PROJECT?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            Call / WhatsApp: {CONTACT.phoneDisplay} — Let&apos;s architect your
            software, AI automation, or digital platform.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/book-a-demo"
              className="rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:brightness-110"
            >
              Book a Free Demo
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
            >
              Request a Quote
            </Link>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-6 py-3.5 text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/25"
            >
              Contact Our Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
