import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Hero3DScene from "@/components/Hero3DScene";
import LogoMarquee from "@/components/LogoMarquee";
import { getProjectBySlug } from "@/data/projects";
import { CONTACT, assetPath } from "@/data/siteData";
import { pageMetadata } from "@/data/seo";

const plans = [
  {
    number: "01",
    title: "Binary MLM Software",
    benefit: "Map two-leg genealogy, placement, volume rules and commission review in one platform.",
    href: "/binary-mlm-software",
  },
  {
    number: "02",
    title: "Unilevel MLM Software",
    benefit: "Set sponsor levels, eligibility conditions and clear commission statements.",
    href: "/unilevel-mlm-software",
  },
  {
    number: "03",
    title: "Matrix MLM Software",
    benefit: "Configure width, depth, placement and cycle tracking around your plan.",
    href: "/matrix-mlm-software",
  },
];

const teamPhotos = [
  { file: "mlm-team-network.webp", alt: "Team reviewing a member network dashboard" },
  { file: "mlm-team-dashboard.webp", alt: "Colleagues planning a digital platform together" },
  { file: "software-team-development.webp", alt: "Software team discussing product screens" },
  { file: "team-product-session.webp", alt: "Team reviewing product and platform workflows" },
  { file: "team-platform-review.webp", alt: "Team presenting a member platform concept" },
];

const featuredProjects = ["alpha-one-web3", "growmint-trade", "voltera-global"].flatMap(
  (slug) => {
    const project = getProjectBySlug(slug);
    return project ? [project] : [];
  },
);

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "PARTH CODEX | MLM Software, AI & Custom Software Development",
  description:
    "Custom MLM software for Binary, Unilevel, Matrix and hybrid plans, plus Crypto/Web3 token development, AI automation, web and mobile apps. Book a free demo in India.",
});

const mlmWhatsAppHref = CONTACT.mlmWhatsappHref;

export default function HomePage() {
  return (
    <div className="bg-white text-slate-900">
      <section
        className="hero-section relative isolate overflow-hidden text-white"
        aria-labelledby="home-hero-title"
      >
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-gradient hero-gradient-left" aria-hidden="true" />
        <div className="hero-gradient hero-gradient-right" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:min-h-[650px] lg:grid-cols-2 lg:gap-8 lg:py-20">
          <div className="relative z-10 max-w-2xl">
            <div className="hero-eyebrow"><span /> MLM SOFTWARE DEVELOPMENT IN INDIA</div>
            <h1 id="home-hero-title" className="mt-5 text-[2.55rem] leading-[1.06] font-extrabold tracking-[-0.045em] sm:text-6xl lg:text-[4rem]">
              MLM software built around <span className="hero-title-gradient">your plan.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Custom Binary, Unilevel, Matrix and hybrid platforms for member genealogy, orders, commissions and admin workflows.
            </p>
            <div className="hero-offer-badge" aria-label="Free MLM software demo offer">
              <span className="hero-offer-burst" aria-hidden="true">✦</span>
              <span><strong>FREE</strong> MLM SOFTWARE DEMO</span>
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/book-a-demo" className="hero-primary-cta">
                Book a Demo <span aria-hidden="true">↗</span>
              </Link>
              <a
                href={mlmWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-whatsapp-cta"
              >
                <WhatsAppIcon /> Get Your MLM Software
              </a>
            </div>
            <p className="mt-5 max-w-xl text-xs leading-5 text-slate-400 sm:text-sm">
              Also building Crypto/Web3 platforms, AI automation, and custom web and mobile applications.
              <Link href="/services" className="ml-1 font-bold text-cyan-200 underline decoration-cyan-300/50 underline-offset-4 hover:text-white">Explore services</Link>
            </p>
          </div>

          <div className="hero-visual-composite">
            <Hero3DScene />
            <Image
              src={assetPath("/assets/homepage/founder-cutout.webp")}
              alt="PARTH CODEX founder"
              fill
              priority
              sizes="(max-width: 1023px) 75vw, 38vw"
              className="hero-founder-cutout"
            />
            <span className="hero-founder-label">PARTH CODEX · FOUNDER</span>
          </div>
        </div>
        <div className="hero-bottom-fade absolute inset-x-0 bottom-0 h-24" aria-hidden="true" />
      </section>

      <section className="brand-section border-b border-slate-100 bg-white px-4 py-7 sm:px-6 sm:py-8" aria-labelledby="brands-heading">
        <div className="mx-auto max-w-7xl">
          <p id="brands-heading" className="text-center text-[11px] font-bold tracking-[0.18em] text-slate-500 uppercase">
            Brands and teams we have worked with
          </p>
          <LogoMarquee />
        </div>
      </section>

      <section className="bg-[#f7f8fc] px-4 py-14 sm:px-6 sm:py-16" aria-labelledby="plans-heading">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <span className="section-kicker">Built around your compensation rules</span>
              <h2 id="plans-heading" className="section-heading !mt-3 text-left">Choose software for <span>your MLM plan.</span></h2>
              <p className="section-description !mx-0 !text-left">Bring member placement, product activity and commission workflows into a platform your team can operate and review.</p>
            </div>
            <Link href="/mlm-plans" className="inline-flex min-h-11 items-center font-bold text-indigo-700 hover:text-cyan-700">
              Compare plan types <span className="ml-2" aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {plans.map((plan) => (
              <Link key={plan.href} href={plan.href} className="mlm-plan-card group p-5 sm:p-6">
                <span className="mlm-plan-icon">{plan.number}</span>
                <h3 className="mt-4 text-lg font-extrabold tracking-tight text-slate-900">{plan.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{plan.benefit}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-indigo-700">
                  Explore this plan <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-6 grid gap-3 border-t border-slate-200 pt-5 sm:grid-cols-3">
            {[
              "Plan rules and qualifications in one place",
              "Clear member and administrator workflows",
              "Order, statement and payout review tools",
            ].map((benefit) => (
              <p key={benefit} className="flex items-start gap-2 text-sm font-semibold leading-6 text-slate-700">
                <span className="hero-check mt-1 shrink-0" aria-hidden="true">✓</span>{benefit}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16" aria-labelledby="crypto-heading">
        <div className="crypto-home-card mx-auto grid max-w-7xl items-center gap-7 overflow-hidden rounded-[1.8rem] bg-[#07112b] p-5 text-white sm:p-8 lg:grid-cols-[1fr_.9fr] lg:gap-10 lg:p-10">
          <div className="relative z-10">
            <span className="section-kicker section-kicker-dark">Crypto &amp; Web3 Development</span>
            <h2 id="crypto-heading" className="mt-3 text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">
              From token concept to <span className="hero-title-gradient">Web3 product.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
              Plan token creation, smart-contract and wallet integration, dashboards, and exchange-listing preparation with a software team.
            </p>
            <ul className="mt-5 grid gap-2 text-sm text-slate-200 sm:grid-cols-2">
              <li className="flex gap-2"><span className="text-cyan-300" aria-hidden="true">✓</span>Token and dashboard development</li>
              <li className="flex gap-2"><span className="text-cyan-300" aria-hidden="true">✓</span>Wallet and Web3 integrations</li>
              <li className="flex gap-2"><span className="text-cyan-300" aria-hidden="true">✓</span>Listing preparation support</li>
              <li className="flex gap-2"><span className="text-cyan-300" aria-hidden="true">✓</span>Admin and member experiences</li>
            </ul>
            <p className="mt-4 max-w-2xl text-xs leading-5 text-slate-400">
              Exchange listings are subject to each exchange’s review and approval; listing outcomes are not guaranteed.
            </p>
            <Link href="/crypto-web3" className="hero-primary-cta mt-6">
              Explore Crypto &amp; Web3 <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="crypto-home-image">
            <Image
              src={assetPath("/assets/homepage/mlm-platform-workspace.webp")}
              alt="Illustrative connected software dashboard and Web3 platform workspace"
              fill
              sizes="(max-width: 1023px) 100vw, 42vw"
              loading="lazy"
              className="object-cover"
            />
            <span className="crypto-image-label">WEB3 PLATFORM CONCEPT</span>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fc] px-4 py-14 sm:px-6 sm:py-16" aria-labelledby="team-visuals-heading">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-kicker">People, plans and platforms</span>
            <h2 id="team-visuals-heading" className="section-heading !mt-3">Software shaped around <span>real workflows.</span></h2>
            <p className="section-description">See the kinds of teams, product conversations and platform views behind a custom software project.</p>
          </div>
          <div className="homepage-photo-rail mt-8" aria-label="Team and software images">
            {teamPhotos.map((photo) => (
              <figure key={photo.file} className="homepage-photo-card">
                <div className="homepage-photo-frame">
                  <Image
                    src={assetPath(`/assets/homepage/${photo.file}`)}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 639px) 78vw, (max-width: 1023px) 38vw, 20vw"
                    loading="lazy"
                    className="object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
              </figure>
            ))}
          </div>
          <div className="mt-5 text-center">
            <Link href="/services" className="text-sm font-bold text-indigo-700 hover:text-cyan-700">See AI, web and mobile services <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16" aria-labelledby="featured-projects-heading">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="section-kicker">Selected work</span>
              <h2 id="featured-projects-heading" className="section-heading !mt-3 text-left">Web3 ideas and plans, <span>made visual.</span></h2>
              <p className="section-description !mx-0 !text-left">Explore selected ecosystem and business-plan presentations from the portfolio.</p>
            </div>
            <Link href="/portfolio" className="inline-flex min-h-11 items-center font-bold text-indigo-700 hover:text-cyan-700">View portfolio <span className="ml-2" aria-hidden="true">↗</span></Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link key={project.slug} href={`/portfolio/${project.slug}`} className="featured-project-card group">
                <div className="featured-project-image">
                  <Image
                    src={assetPath(project.thumbnail)}
                    alt={`${project.name} presentation cover`}
                    fill
                    sizes="(max-width: 767px) 92vw, 31vw"
                    loading="lazy"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[10px] font-extrabold uppercase tracking-[.14em] text-indigo-600">{project.category} · Presentation</span>
                  <h3 className="mt-2 text-base font-extrabold leading-snug text-slate-900">{project.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{project.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-indigo-700">View project <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-slate-500">Portfolio examples shown are presentations and project visuals; they do not claim that a token has been listed on an exchange.</p>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="final-cta-panel mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-10 text-center text-white sm:px-12 sm:py-14">
          <div className="final-cta-orb" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="section-kicker section-kicker-dark">Free MLM software demo</span>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">Bring your plan. See the platform possibilities.</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">Discuss the rules, member tools and product workflows your business needs.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/book-a-demo" className="hero-primary-cta">Book a Demo <span aria-hidden="true">↗</span></Link>
              <a href={mlmWhatsAppHref} target="_blank" rel="noopener noreferrer" className="hero-whatsapp-cta">
                <WhatsAppIcon /> Get Your MLM Software
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">Prefer a call? <a className="font-semibold text-cyan-200 hover:text-white" href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></p>
          </div>
        </div>
      </section>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="h-5 w-5 shrink-0">
      <path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.56 14.87L2 22l5.29-1.39A9.96 9.96 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.14.83.84-3.06-.2-.31A8.12 8.12 0 1 1 12.04 20.1Zm4.45-6.08c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.1-.49.11-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.11.15 1.53.09.47-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}
