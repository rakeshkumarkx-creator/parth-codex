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
import Reveal from "@/components/Reveal";

const categoryIconColors: Record<string, string> = {
  mlm: "from-blue-600 to-cyan-500",
  web: "from-sky-500 to-blue-600",
  crypto: "from-indigo-600 to-purple-600",
  gaming: "from-pink-600 to-rose-500",
  ai: "from-violet-600 to-purple-600",
  mobile: "from-cyan-500 to-teal-500",
  creative: "from-amber-500 to-orange-500",
  programming: "from-emerald-500 to-teal-600",
};

export default function HomePage() {
  return (
    <div className="bg-white text-slate-900">
      {/* 1. DARK NAVY CORPORATE HERO WITH LARGE CEO PROFILE */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04091A] via-[#091638] to-[#0B1D4A] pt-8 pb-20 text-white sm:pt-14 sm:pb-28">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55" />
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="min-w-0 lg:col-span-6">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-cyan-300 sm:text-xs">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              MLM • Web • AI • Crypto • Gaming
            </div>

            <h1 className="animate-fade-up-delay-1 mt-4 text-3xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              BUILD. AUTOMATE. SCALE YOUR BUSINESS{" "}
              <span className="text-cyan-400">WITH TECHNOLOGY.</span>
            </h1>

            <p className="animate-fade-up-delay-2 mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base lg:text-lg">
              From MLM Software to AI Automation, Web Development, Crypto
              Platforms and Digital Solutions — We Build Technology for Modern
              Businesses.
            </p>

            <ul className="animate-fade-up-delay-2 mt-5 grid gap-2 text-xs font-semibold text-slate-200 sm:grid-cols-2 sm:text-sm">
              {[
                "MLM & Direct Selling Software",
                "Website & Mobile App Development",
                "AI Automation & Digital Agency",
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

            {/* CTAs */}
            <div className="animate-fade-up-delay-3 mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/book-a-demo"
                className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition hover:scale-[1.02] hover:brightness-110 sm:w-auto"
              >
                Book a Free Demo →
              </Link>
              <Link
                href="/services"
                className="w-full rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-center text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20 sm:w-auto"
              >
                Explore Our Services
              </Link>
              <Link
                href="/portfolio"
                className="w-full rounded-full border border-cyan-400/40 bg-[#050C24]/70 px-6 py-3.5 text-center text-sm font-bold text-cyan-300 transition hover:bg-cyan-500/15 sm:w-auto"
              >
                View Our Portfolio
              </Link>
            </div>
          </div>

          {/* Right Large CEO / Founder Profile Visual */}
          <div className="animate-fade-up-delay-2 relative min-w-0 lg:col-span-6">
            <div className="relative mx-auto max-w-lg overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-b from-white/10 via-blue-950/40 to-[#04091A]/90 p-5 pb-0 shadow-2xl backdrop-blur-md">
              <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5 text-xs font-bold text-cyan-300">
                <span>FOUNDER &amp; CEO • PARTH CODEX</span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] text-emerald-300">
                  ● Software Solutions
                </span>
              </div>
              <img
                src={assetPath("/images/founder.png")}
                alt="Founder & CEO of PARTH CODEX Software Solutions"
                className="animate-float-slow mx-auto h-80 w-auto object-contain object-bottom sm:h-[420px] lg:h-[460px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING CORPORATE PILLARS BAR */}
      <Reveal className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl sm:grid-cols-4 sm:p-6">
          {[
            { label: "Architecture", value: "Custom-Built", color: "text-blue-600" },
            { label: "Design System", value: "Mobile-First", color: "text-cyan-600" },
            { label: "Automation", value: "24/7 AI Ready", color: "text-purple-600" },
            { label: "Support", value: "End-to-End", color: "text-emerald-600" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-slate-50 px-3 py-3 text-center transition hover:bg-blue-50/70"
            >
              <p className={`text-sm font-extrabold sm:text-lg ${item.color}`}>
                {item.value}
              </p>
              <p className="mt-0.5 text-[11px] font-semibold text-slate-500 sm:text-xs">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* 2. OUR CORE SOLUTIONS */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Our Core <span className="text-blue-600">Solutions</span>
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              End-to-end digital and software solutions engineered for scale.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Reveal delayMs={80}>
              <Link
                href="/mlm-software"
                className="group flex h-full flex-col justify-between rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 p-7 text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
              >
                <div>
                  <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                    Flagship Software
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold">
                    MLM Software Development
                  </h3>
                  <p className="mt-2 text-sm text-blue-100">
                    Complete Binary, Unilevel, Matrix, Board, Generation,
                    Hybrid, ROI &amp; Product-Based Direct Selling platforms.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white transition group-hover:translate-x-1">
                  Explore MLM Solutions →
                </span>
              </Link>
            </Reveal>

            <Reveal delayMs={160}>
              <Link
                href="/ai-digital-agency"
                className="group flex h-full flex-col justify-between rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700 p-7 text-white shadow-lg shadow-purple-600/20 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
              >
                <div>
                  <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                    AI &amp; Automation
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold">
                    AI Digital Agency
                  </h3>
                  <p className="mt-2 text-sm text-purple-100">
                    24/7 AI Chatbots, AI Voice Assistants, Autonomous AI Agents,
                    Business Automation &amp; Performance Marketing.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white transition group-hover:translate-x-1">
                  Explore AI Agency →
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. COMPLETE SERVICES */}
      <section
        id="services"
        className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our <span className="text-blue-600">Services</span>
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Everything you need to build, automate, and grow your business
              online.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {serviceCategories.map((cat, idx) => (
              <Reveal key={cat.id} delayMs={(idx % 4) * 70}>
                <div className="h-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${
                          categoryIconColors[cat.id] ||
                          "from-blue-600 to-cyan-500"
                        } text-xs font-extrabold text-white shadow-md`}
                      >
                        PC
                      </span>
                      <div>
                        <h3 className="text-lg font-extrabold text-slate-900">
                          {cat.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                          {cat.subtitle}
                        </p>
                      </div>
                    </div>
                    <Link
                      href={cat.href}
                      className="shrink-0 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                    >
                      View →
                    </Link>
                  </div>

                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {cat.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50/50"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:scale-[1.02] hover:bg-blue-700"
            >
              View All Services Directory →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 4. FEATURED SOLUTIONS */}
      <section id="featured-solutions" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Featured <span className="text-blue-600">Platforms</span>
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Interactive laptop &amp; mobile previews of our enterprise software
              dashboards.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featuredSolutions.map((sol, idx) => (
              <Reveal key={sol.slug} delayMs={(idx % 4) * 60}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/70 p-4 transition duration-300 hover:-translate-y-1.5 hover:border-blue-400 hover:bg-white hover:shadow-xl">
                  <div>
                    <div className="rounded-2xl bg-[#060E2B] p-3">
                      <DeviceMockup kind={sol.kind} title={sol.title} />
                    </div>
                    <span className="mt-4 inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold text-blue-700">
                      {sol.category}
                    </span>
                    <h3 className="mt-2 text-base font-extrabold text-slate-900">
                      {sol.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {sol.description}
                    </p>
                  </div>

                  <Link
                    href={`/portfolio/${sol.slug}`}
                    className="mt-5 block rounded-xl bg-slate-900 py-2.5 text-center text-xs font-bold text-white transition hover:bg-blue-600"
                  >
                    View Demo →
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL PORTFOLIO */}
      <PortfolioSection />

      {/* 6. OUR WORKING PROCESS */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our Working <span className="text-blue-600">Process</span>
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              A simple, transparent, and proven 6-step engineering workflow.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workingProcess.map((p, idx) => (
              <Reveal key={p.step} delayMs={(idx % 3) * 70}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-extrabold text-white shadow-md shadow-blue-600/20">
                      {p.step}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {p.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE PARTH CODEX */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Why Choose <span className="text-blue-600">PARTH CODEX?</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyParthCodex.map((item, idx) => (
              <Reveal key={item.title} delayMs={(idx % 4) * 60}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-xs font-extrabold text-blue-600">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-3.5 text-base font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. DARK NAVY CORPORATE CTA BANNER */}
      <section className="bg-white px-4 py-14 sm:px-6">
        <Reveal className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#04091A] via-[#0B1C48] to-[#13296B] px-6 py-12 text-center text-white shadow-2xl sm:px-12">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">
            PARTH CODEX – SOFTWARE SOLUTIONS
          </p>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">
            Have a Project in Mind?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            Let&apos;s turn your idea into a powerful, scalable digital solution.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={CONTACT.phoneHref}
              className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:scale-[1.03] hover:brightness-110"
            >
              Call Now: {CONTACT.phoneDisplay}
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-emerald-400/50 bg-emerald-500/15 px-7 py-3.5 text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/25"
            >
              Chat on WhatsApp
            </a>
            <Link
              href="/book-a-demo"
              className="rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
            >
              Book a Demo
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-cyan-400"
            >
              Get a Free Quote
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
