import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { planGuideItems } from "@/data/mlmPlans";
import { pageMetadata } from "@/data/seo";

export const metadata: Metadata = pageMetadata({
  path: "/mlm-plans/",
  title: "MLM Plan Types: Binary, Unilevel & Matrix | PARTH CODEX",
  description:
    "Compare Binary, Unilevel, Matrix, Board, Generation, Hybrid and product-based MLM plan structures, plus the software workflows each may need.",
});

const planDetails: Record<string, string> = {
  Binary: "Two primary legs with business-defined placement, qualifying volume, matching and carry-forward rules.",
  Unilevel: "A sponsor tree organized by levels, with configured depth, eligibility and level-based commission rules.",
  Matrix: "Defined width and depth, position assignment, spillover behavior and cycle tracking.",
  "Board or cycling": "Position-based structures where entry, movement, cycle events and associated rules need traceable records.",
  Generation: "Depth or leadership groups with company-defined qualification and commission rules.",
  Hybrid: "A combination of plan mechanics that needs explicit calculation, qualification and reporting rules.",
  "Product-based direct selling": "Product catalogues, orders, volume credit, repeat purchases and member account workflows.",
};

export default function MLMPlansPage() {
  return (
    <div className="bg-white text-slate-900">
      <section className="relative isolate overflow-hidden bg-[#070d24] px-4 py-16 text-white sm:px-6 sm:py-24">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-gradient hero-gradient-right" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl text-center">
          <p className="eyebrow-light">MLM compensation plan guide</p>
          <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-[-.045em] sm:text-5xl lg:text-6xl">
            MLM plan types, explained for <span className="hero-title-gradient">software planning.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            Compare Binary, Unilevel, Matrix and other direct-selling structures. Start with the plan rules your business uses, then map the genealogy, orders, qualifications and commission workflows the platform must support.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/mlm-software" className="hero-primary-cta">Explore MLM software <span aria-hidden="true">↗</span></Link>
            <Link href="/book-a-demo" className="hero-secondary-cta">Discuss your requirements</Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="plan-list-heading">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-3xl">
            <span className="section-kicker">Structures and workflows</span>
            <h2 id="plan-list-heading" className="section-heading !mt-3 text-left">Common MLM and direct-selling plan types</h2>
            <p className="section-description !mx-0 !text-left">A plan name alone does not define every calculation. Document the rules and exceptions your software needs to implement.</p>
          </Reveal>
          <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {planGuideItems.map((plan, index) => (
              <article key={plan.name} className="mlm-plan-card p-6 sm:p-7">
                <span className="mlm-plan-icon">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-xl font-extrabold text-slate-900">{plan.name} MLM plan</h3>
                <p className="mt-2 min-h-[4.5rem] text-sm leading-6 text-slate-600">{planDetails[plan.name]}</p>
                {plan.slug ? (
                  <Link href={`/${plan.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-indigo-700 hover:text-cyan-700">
                    Explore {plan.name} MLM software <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <Link href="/mlm-software" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-indigo-700 hover:text-cyan-700">
                    Discuss plan requirements <span aria-hidden="true">→</span>
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f6f8fc] px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="software-workflows-heading">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <span className="section-kicker">From plan to platform</span>
            <h2 id="software-workflows-heading" className="section-heading !mt-3 text-left">What MLM software needs to make clear</h2>
            <p className="section-description !mx-0 !text-left">Good plan software helps members and operators understand the same rules through the right tools and records.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Genealogy and placement", "Show sponsor relationships, member positions, changes and the plan version that applies."],
              ["Orders and qualification", "Connect eligible products or activity to documented qualification and volume rules."],
              ["Commission statements", "Make calculation inputs, adjustments, periods and payout status reviewable."],
              ["Admin controls", "Manage roles, configuration changes, support actions and audit history."],
            ].map(([title, description]) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <h3 className="font-extrabold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="plan-faq-heading">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <span className="section-kicker">FAQs</span>
            <h2 id="plan-faq-heading" className="section-heading !mt-3 text-left">Choosing an MLM plan structure</h2>
          </div>
          <div>
            <details className="mlm-faq-item">
              <summary>Which MLM plan is best for a business?</summary>
              <p>There is no single best structure for every business. Compare the products, customer experience, operational needs and approved compensation rules with qualified business and legal advisers before selecting a plan.</p>
            </details>
            <details className="mlm-faq-item">
              <summary>Can one MLM software platform support different plan types?</summary>
              <p>A platform can be designed to support more than one plan, but each structure needs its own configuration, calculation rules, permissions and reporting requirements defined before development.</p>
            </details>
            <details className="mlm-faq-item">
              <summary>What should be documented before building MLM software?</summary>
              <p>Document member placement, product eligibility, qualification conditions, calculation examples, payout timing, exceptions, data permissions and how changes to a plan are approved.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6">
        <div className="final-cta-panel mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="final-cta-orb" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="section-kicker section-kicker-dark">Have a plan in mind?</span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Map its rules into a software brief.</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">Tell us how members, products and commissions should work. We’ll discuss the platform requirements with you.</p>
            <Link href="/book-a-demo" className="hero-primary-cta mt-7">Book a software demo <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
