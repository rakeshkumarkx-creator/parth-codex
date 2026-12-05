import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { CONTACT, assetPath } from "@/data/siteData";
import { SITE_URL } from "@/data/seo";
import type { MLMPlanPageData } from "@/data/mlmPlans";

export default function MLMPlanLandingPage({
  plan,
}: {
  plan: MLMPlanPageData;
}) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: plan.name,
    serviceType: "Custom direct-selling software development",
    description: plan.description,
    provider: {
      "@type": "Organization",
      name: "PARTH CODEX",
      url: SITE_URL,
    },
    areaServed: { "@type": "Country", name: "India" },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: plan.questions.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className="bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="relative isolate overflow-hidden bg-[#070d24] px-4 py-16 text-white sm:px-6 sm:py-24">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-gradient hero-gradient-right" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.04fr_.96fr] lg:gap-14">
          <div className="relative z-10">
            <nav aria-label="Breadcrumb" className="mb-6 text-xs font-semibold text-slate-400">
              <Link href="/" className="transition hover:text-cyan-200">Home</Link>
              <span className="mx-2 text-slate-600">/</span>
              <Link href="/mlm-software" className="transition hover:text-cyan-200">MLM Software</Link>
              <span className="mx-2 text-slate-600">/</span>
              <span aria-current="page" className="text-slate-200">{plan.name}</span>
            </nav>
            <p className="eyebrow-light">Plan-specific software development</p>
            <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] font-extrabold tracking-[-.045em] sm:text-5xl lg:text-[3.65rem]">
              {plan.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              {plan.intro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/book-a-demo" className="hero-primary-cta">
                Discuss your plan <span aria-hidden="true">↗</span>
              </Link>
              <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="hero-secondary-cta">
                Chat on WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="mt-5 max-w-xl text-xs leading-5 text-slate-400">
              Software follows the compensation and operating rules approved by your business. No income outcome is implied.
            </p>
          </div>
          <div className="relative mx-auto aspect-[1.35] w-full max-w-[650px] overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0c1535] shadow-[0_30px_90px_rgba(0,0,0,.36)]">
            <Image
              src={assetPath("/assets/hero/mlm-platform-hero.webp")}
              alt="Illustrative 3D view of a software dashboard and member network"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080e25]/30 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-[#0a1230]/75 px-3 py-1.5 text-[10px] font-bold tracking-wide text-slate-200 backdrop-blur">ILLUSTRATIVE PLATFORM CONCEPT</span>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f8fc] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.78fr_1.22fr] lg:gap-16">
          <Reveal>
            <span className="section-kicker">Plan logic</span>
            <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-4xl">How {plan.name.replace(" Software", "")} works in a platform</h2>
            <p className="mt-5 text-base leading-7 text-slate-600">{plan.model}</p>
            <Link href="/mlm-plans" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-indigo-700 hover:text-cyan-700">
              Compare all MLM plan types <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-3">
            {plan.workflows.map((workflow, index) => (
              <Reveal key={workflow.title} delayMs={index * 70}>
                <article className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <span className="mlm-plan-icon">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-5 text-base font-extrabold text-slate-900">{workflow.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{workflow.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-3xl">
            <span className="section-kicker">Discovery checklist</span>
            <h2 className="section-heading !mt-3 text-left">Rules to define before development</h2>
            <p className="section-description !mx-0 !text-left">Clear plan definitions help the product, calculations and statements agree with one another.</p>
          </Reveal>
          <div className="mt-8 grid gap-x-10 md:grid-cols-2">
            {plan.configure.map((item) => (
              <div key={item.title} className="mlm-feature-row">
                <span className="mlm-feature-check" aria-hidden="true">✓</span>
                <div>
                  <h3 className="font-extrabold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fc] px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="faq-heading">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <span className="section-kicker">Common questions</span>
            <h2 id="faq-heading" className="section-heading !mt-3 text-left">About {plan.name}</h2>
          </div>
          <div>
            {plan.questions.map((item) => (
              <details key={item.question} className="mlm-faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="final-cta-panel mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="final-cta-orb" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="section-kicker section-kicker-dark">Start with your plan rules</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Walk through your {plan.name.replace(" Software", "")} requirements.</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">Bring the structure, qualification rules and workflows you want the platform to support.</p>
            <Link href="/book-a-demo" className="hero-primary-cta mt-7">Book a software demo <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
