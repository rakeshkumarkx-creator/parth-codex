import Link from "next/link";
import {
  assetPath,
  CONTACT,
  featuredSolutions,
  serviceCategories,
  whyParthCodex,
  workingProcess,
} from "@/data/siteData";
import DeviceMockup from "@/components/DeviceMockup";
import PortfolioSection from "@/components/PortfolioSection";

export default function HomePage() {
  return (
    <div className="bg-neon-mesh text-slate-100">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-cyan-500/20 bg-neon-mesh pt-8 pb-14 sm:pt-16 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-80" />
        <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-purple-600/25 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-cyan-300 sm:px-4 sm:text-xs">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-cyan-400" />
              MLM • Web • AI • Crypto • Gaming
            </div>

            <h1 className="mt-4 text-[1.75rem] leading-[1.15] font-extrabold tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-[3.35rem]">
              BUILD. AUTOMATE. SCALE YOUR BUSINESS{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                WITH TECHNOLOGY.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-base lg:text-lg">
              From MLM Software to AI Automation, Web Development, Crypto
              Platforms and Digital Solutions — We Build Technology for Modern
              Businesses.
            </p>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3.5">
              <Link
                href="/book-a-demo"
                className="w-full rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-6 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:brightness-110 sm:w-auto"
              >
                Book a Free Demo →
              </Link>
              <Link
                href="/services"
                className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-center text-sm font-bold text-white transition hover:border-cyan-400 hover:text-cyan-300 sm:w-auto"
              >
                Explore Our Services
              </Link>
              <Link
                href="/portfolio"
                className="w-full rounded-xl border border-purple-500/40 bg-purple-500/10 px-6 py-3.5 text-center text-sm font-bold text-purple-200 transition hover:bg-purple-500/20 sm:w-auto"
              >
                View Our Portfolio
              </Link>
            </div>

            {/* Engineering Pillars Strip */}
            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-10 sm:grid-cols-4 sm:gap-3">
              {[
                { label: "Architecture", value: "Custom-Built" },
                { label: "Interfaces", value: "Mobile-First" },
                { label: "Automation", value: "24/7 AI Ready" },
                { label: "Delivery", value: "End-to-End" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-800 bg-[#081028]/80 px-3 py-2.5 sm:px-3.5 sm:py-3"
                >
                  <p className="text-[11px] font-medium text-slate-400">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-xs font-extrabold text-cyan-300 sm:text-sm">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual: Founder + Coding Screen + Dashboard */}
          <div className="relative min-w-0 lg:col-span-6">
            <div className="relative mx-auto w-full max-w-lg">
              {/* Background Code Screen */}
              <div className="rounded-2xl border border-slate-800 bg-[#070E24] p-3 shadow-2xl sm:rounded-3xl sm:p-4">
                <div className="mb-2.5 flex items-center justify-between border-b border-slate-800 pb-2 sm:mb-3 sm:pb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="truncate text-[10px] font-bold tracking-wider text-cyan-300 sm:text-[11px]">
                    PARTH CODEX • CORE ENGINE
                  </span>
                </div>
                <pre className="overflow-x-auto whitespace-pre-wrap break-words font-mono text-[10px] leading-relaxed text-slate-400 sm:text-[11px]">
                  <code>
                    <span className="text-purple-400">export async function</span>{" "}
                    <span className="text-cyan-300">scaleBusiness</span>(client){" "}
                    {"{\n"}
                    {"  "}const stack = [<span className="text-emerald-400">&quot;MLM&quot;</span>,{" "}
                    <span className="text-emerald-400">&quot;AI_Agents&quot;</span>,{" "}
                    <span className="text-emerald-400">&quot;Web3&quot;</span>];{"\n"}
                    {"  "}await deployPlatform(client, {"{ "}security:{" "}
                    <span className="text-blue-400">&quot;enterprise&quot;</span>{" }"});{"\n"}
                    {"  "}return {"{ "}status:{" "}
                    <span className="text-emerald-400">&quot;PRODUCTION_READY&quot;</span>{" }"};{"\n"}
                    {"}"}
                  </code>
                </pre>

                {/* Founder Photo */}
                <div className="relative mt-3 overflow-hidden rounded-2xl bg-gradient-to-b from-blue-950/60 via-[#081230] to-[#04091A] pt-4">
                  <img
                    src={assetPath("/images/founder.png")}
                    alt="Founder of PARTH CODEX Software Solutions working on laptop"
                    className="mx-auto h-72 w-auto object-contain object-bottom sm:h-80"
                  />

                  {/* Floating AI Badge */}
                  <div className="absolute top-4 right-4 rounded-2xl border border-purple-500/40 bg-[#081028]/90 px-3.5 py-2.5 text-center shadow-xl backdrop-blur-md">
                    <p className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-base font-extrabold text-transparent">
                      AI
                    </p>
                    <p className="text-[10px] font-bold text-slate-200">
                      Powered
                      <br />
                      Solutions
                    </p>
                  </div>

                  {/* Floating Dashboard Status */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-2xl border border-slate-700/80 bg-[#050B1F]/90 px-4 py-2.5 backdrop-blur-md">
                    <div>
                      <p className="text-[10px] font-semibold text-cyan-400">
                        PARTH CODEX STUDIO
                      </p>
                      <p className="text-xs font-bold text-white">
                        Full-Stack • AI • Web3 • Mobile
                      </p>
                    </div>
                    <Link
                      href="/book-a-demo"
                      className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-1.5 text-[11px] font-bold text-white"
                    >
                      Live Demo
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPLETE SERVICES */}
      <section
        id="services"
        className="relative border-b border-cyan-500/20 bg-[#070E2A] py-20"
      >
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
              Complete Technology Ecosystem
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              End-to-End Software &amp;{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Digital Services
              </span>
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Every service engineered with clean architecture, modern UI/UX,
              and scalable performance.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {serviceCategories.map((cat) => (
              <div
                key={cat.id}
                className="glass-card flex flex-col justify-between rounded-3xl border border-slate-800 p-6 transition hover:border-cyan-500/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className={`inline-block h-1.5 w-14 rounded-full bg-gradient-to-r ${cat.accent}`}
                      />
                      <h3 className="mt-3 text-xl font-extrabold text-white">
                        {cat.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                        {cat.subtitle}
                      </p>
                    </div>
                    <Link
                      href={cat.href}
                      className="shrink-0 rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-bold text-cyan-300 transition hover:border-cyan-400"
                    >
                      Explore →
                    </Link>
                  </div>

                  {/* Individual Service Cards */}
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {cat.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 rounded-xl border border-slate-800/90 bg-[#050B1F]/80 px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-blue-500/40 hover:text-cyan-300"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110"
            >
              View All Services Directory →
            </Link>
          </div>
        </div>
      </section>

      {/* 3. FEATURED SOLUTIONS */}
      <section
        id="featured-solutions"
        className="relative border-b border-cyan-500/20 bg-neon-mesh py-20"
      >
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-purple-300">
              Flagship Platforms
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Featured{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Software Solutions
              </span>
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Interactive laptop &amp; mobile previews of our core enterprise
              systems.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featuredSolutions.map((sol) => (
              <div
                key={sol.slug}
                className="glass-card flex flex-col justify-between rounded-3xl border border-slate-800 p-5 transition hover:-translate-y-1 hover:border-cyan-500/50"
              >
                <div>
                  <div className="rounded-2xl border border-slate-800 bg-[#030712] p-3">
                    <DeviceMockup kind={sol.kind} title={sol.title} />
                  </div>
                  <span className="mt-4 inline-block rounded-full bg-blue-500/15 px-2.5 py-0.5 text-[10px] font-bold text-cyan-300">
                    {sol.category}
                  </span>
                  <h3 className="mt-2 text-base font-extrabold text-white">
                    {sol.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {sol.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {sol.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-md border border-slate-800 bg-slate-900/90 px-2 py-0.5 text-[10px] font-medium text-slate-300"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/portfolio/${sol.slug}`}
                  className="mt-5 block rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-2.5 text-center text-xs font-bold text-white transition hover:brightness-110"
                >
                  View Demo →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PORTFOLIO */}
      <PortfolioSection />

      {/* 5. WHY PARTH CODEX */}
      <section className="relative border-t border-cyan-500/20 bg-[#070E2A] py-20">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
              Engineering Standards
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                PARTH CODEX?
              </span>
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyParthCodex.map((item, idx) => (
              <div
                key={item.title}
                className="glass-card rounded-2xl border border-slate-800 p-6 transition hover:border-cyan-500/40"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-xs font-extrabold text-white">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 text-base font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR WORKING PROCESS */}
      <section className="relative border-t border-cyan-500/20 bg-neon-mesh py-20">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-purple-300">
              Transparent Delivery
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Our Working Process
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workingProcess.map((p) => (
              <div
                key={p.step}
                className="glass-card rounded-2xl border border-slate-800 p-6 transition hover:border-purple-500/50"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-1 text-xs font-extrabold text-white">
                    {p.step}
                  </span>
                  <h3 className="text-base font-extrabold text-white">
                    {p.title}
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT CTA BANNER */}
      <section className="border-t border-slate-800/80 bg-gradient-to-br from-[#07102E] via-[#050B1F] to-[#110A2A] py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
            PARTH CODEX – SOFTWARE SOLUTIONS
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            Let&apos;s Build Your Next Platform
          </h2>
          <p className="mt-3 text-base font-bold text-cyan-300 sm:text-lg">
            Call / WhatsApp: {CONTACT.phoneDisplay}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <a
              href={CONTACT.phoneHref}
              className="rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
            >
              Call Now
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-6 py-3.5 text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/25"
            >
              WhatsApp Us
            </a>
            <Link
              href="/book-a-demo"
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
            >
              Book a Demo
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-bold text-white transition hover:border-cyan-400"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
