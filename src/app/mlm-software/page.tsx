import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, SITE_URL } from "@/data/seo";

export const metadata: Metadata = pageMetadata({
  path: "/mlm-software/",
  title: "MLM Software Development Company in India | PARTH CODEX",
  description:
    "PARTH CODEX develops custom MLM software for Binary, Unilevel, Matrix and hybrid plans, with genealogy, orders, commission workflows and member tools.",
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "MLM Software Development",
  serviceType: "Custom MLM and direct-selling software development",
  description:
    "Custom software for direct-selling operations, plan configuration, member genealogy, orders, commissions and reporting.",
  provider: { "@type": "Organization", name: "PARTH CODEX", url: SITE_URL },
  areaServed: { "@type": "Country", name: "India" },
};

const capabilities = [
  { title: "Compensation plan configuration", body: "Define Binary, Unilevel, Matrix, Board, Generation or hybrid rules, qualification conditions and calculation examples." },
  { title: "Member genealogy", body: "Give members and administrators role-appropriate views of sponsor relationships, placement and network activity." },
  { title: "Orders and product volume", body: "Connect product catalogues, orders and eligible volume rules when commerce workflows are part of the scope." },
  { title: "Commission statements", body: "Present the plan inputs, calculation period, adjustments and payout status for member and finance review." },
  { title: "Administration and reporting", body: "Plan member support tools, role permissions, operational reports and change history around your process." },
  { title: "Web and mobile experiences", body: "Design responsive member and administrator experiences for the devices and workflows your teams use." },
];

export default function MLMSoftwarePage() {
  return (
    <div className="bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="relative isolate overflow-hidden bg-[#070d24] px-4 py-16 text-white sm:px-6 sm:py-24">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-gradient hero-gradient-right" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl text-center">
          <p className="eyebrow-light">Custom direct-selling platform development</p>
          <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-[-.045em] sm:text-5xl lg:text-6xl">
            MLM software for the plan <span className="hero-title-gradient">your business operates.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            PARTH CODEX is an MLM software development company in India. We scope custom platforms around your compensation rules, member workflows, products, orders and reporting needs.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/book-a-demo" className="hero-primary-cta">Book an MLM Software Demo <span aria-hidden="true">↗</span></Link>
            <Link href="/mlm-plans" className="hero-secondary-cta">Compare MLM plan types <span aria-hidden="true">→</span></Link>
          </div>
          <p className="mt-5 text-xs text-slate-400">Discuss your plan rules directly with our team: <a className="font-semibold text-cyan-200 hover:text-white" href="tel:+919113798955">91137 98955</a></p>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="mlm-capabilities-heading">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="section-kicker">Core platform modules</span>
            <h2 id="mlm-capabilities-heading" className="section-heading !mt-3 text-left">A connected MLM software platform</h2>
            <p className="section-description !mx-0 !text-left">Choose the modules that fit your operating model and define how their data and permissions should work together.</p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item, index) => (
              <article key={item.title} className="mlm-plan-card p-6 sm:p-7">
                <span className="mlm-plan-icon">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-lg font-extrabold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f6f8fc] px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="plan-software-heading">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <span className="section-kicker">Plan-specific software</span>
              <h2 id="plan-software-heading" className="section-heading !mt-3 text-left">Explore common MLM plan implementations</h2>
              <p className="section-description !mx-0 !text-left">Each plan needs its own placement, qualification, calculation and reporting decisions.</p>
            </div>
            <Link href="/mlm-plans" className="font-extrabold text-indigo-700 hover:text-cyan-700">See all plan types <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { name: "Binary MLM Software", detail: "Two-leg genealogy, matching, carry-forward and configured payout rules.", href: "/binary-mlm-software" },
              { name: "Unilevel MLM Software", detail: "Sponsor levels, depth rules, qualifications and commission statements.", href: "/unilevel-mlm-software" },
              { name: "Matrix MLM Software", detail: "Defined width and depth, placement, spillover and cycle tracking.", href: "/matrix-mlm-software" },
            ].map((plan) => (
              <Link key={plan.href} href={plan.href} className="mlm-plan-card group p-6 sm:p-7">
                <h3 className="text-xl font-extrabold text-slate-900">{plan.name}</h3>
                <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-slate-600">{plan.detail}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-indigo-700">View plan details <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="mlm-pricing-heading">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-3xl">
            <span className="section-kicker">Scope before estimate</span>
            <h2 id="mlm-pricing-heading" className="section-heading !mt-3 text-left">What affects MLM software pricing?</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">MLM software pricing depends on the plan’s calculation rules, number of member and admin workflows, product and payment integrations, migration needs, mobile applications and support expectations. Share those requirements to receive a scope-specific discussion rather than a generic price promise.</p>
          </div>
          <Link href="/book-a-demo" className="hero-primary-cta shrink-0">Request a software estimate <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="bg-[#f6f8fc] px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="mlm-faq-heading">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <span className="section-kicker">FAQs</span>
            <h2 id="mlm-faq-heading" className="section-heading !mt-3 text-left">About MLM software development</h2>
          </div>
          <div>
            <details className="mlm-faq-item">
              <summary>What does MLM software include?</summary>
              <p>Depending on the brief, it can include member onboarding, genealogy, plan configuration, product and order workflows, commission statements, administration, reporting and mobile experiences.</p>
            </details>
            <details className="mlm-faq-item">
              <summary>Can a platform support Binary, Unilevel and Matrix plans?</summary>
              <p>A custom platform can be scoped for one or more compensation structures. Each plan needs its own documented qualifications, calculation examples, permissions and reporting rules.</p>
            </details>
            <details className="mlm-faq-item">
              <summary>How much does custom MLM software cost?</summary>
              <p>There is no single price for every project. Cost depends on the compensation rules, modules, integrations, data migration and support scope. Share your requirements for a project-specific estimate.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="final-cta-panel mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="final-cta-orb" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="section-kicker section-kicker-dark">PARTH CODEX · MLM SOFTWARE COMPANY</span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Bring your plan rules to a software demo.</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">Show us the member, product and commission workflows you need. We’ll discuss a practical project scope with you.</p>
            <Link href="/book-a-demo" className="hero-primary-cta mt-7">Book a Free Demo <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
