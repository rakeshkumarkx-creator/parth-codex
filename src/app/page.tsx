import Link from "next/link";
import {
  CONTACT,
  developmentProcess,
  serviceCategories,
  whyParthCodex,
} from "@/data/siteData";
import LogoMarquee from "@/components/LogoMarquee";
import PortfolioSection from "@/components/PortfolioSection";
import Reveal from "@/components/Reveal";

const coreServices = serviceCategories.slice(0, 6);

function HeroProductVisual() {
  return (
    <div role="img" className="hero-visual relative mx-auto w-full max-w-[590px]" aria-label="Abstract 3D preview of software dashboards">
      <div className="hero-orbit hero-orbit-one" />
      <div className="hero-orbit hero-orbit-two" />
      <div className="hero-glow" />
      <div className="hero-float-card hero-float-card-top">
        <span className="hero-float-dot" />
        <span>Digital products</span>
      </div>
      <div className="hero-dashboard">
        <div className="hero-dashboard-top">
          <div className="flex gap-1.5"><i /><i /><i /></div>
          <span>YOUR NEXT PLATFORM</span>
          <span className="hero-live"><i /> READY TO BUILD</span>
        </div>
        <div className="hero-dashboard-body">
          <div className="hero-sidebar"><b /><i /><i /><i /><i /><i /></div>
          <div className="hero-workspace">
            <div className="hero-heading-lines"><i /><i /></div>
            <div className="hero-metric-row"><i /><i /><i /></div>
            <div className="hero-chart-panel">
              <div className="hero-chart-header"><i /><i /></div>
              <div className="hero-chart-bars">{[34, 52, 43, 72, 59, 84, 67, 94, 74, 100].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
            </div>
            <div className="hero-bottom-row"><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <div className="hero-mobile-card">
        <div className="hero-mobile-camera" />
        <div className="hero-mobile-title" />
        <div className="hero-mobile-block" />
        <div className="hero-mobile-block short" />
        <div className="hero-mobile-action" />
      </div>
      <div className="hero-float-card hero-float-card-bottom">
        <span className="hero-planet">✦</span>
        <span>Built around your business</span>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="bg-white text-slate-900">
      <section className="hero-section relative isolate overflow-hidden text-white">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-gradient hero-gradient-left" aria-hidden="true" />
        <div className="hero-gradient hero-gradient-right" aria-hidden="true" />
        <div className="relative mx-auto grid min-h-[670px] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-8 lg:py-24">
          <div className="relative z-10 max-w-2xl">
            <div className="hero-eyebrow"><span /> AI, SOFTWARE & DIGITAL PRODUCTS</div>
            <h1 className="mt-6 text-[2.65rem] leading-[1.08] font-extrabold tracking-[-0.045em] sm:text-6xl lg:text-[4.2rem]">
              Build what your business <span className="hero-title-gradient">needs next.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              From custom software and mobile apps to AI automation and Web3, PARTH CODEX helps turn complex ideas into useful digital products.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/book-a-demo" className="hero-primary-cta">
                Book a Free Demo <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/portfolio" className="hero-secondary-cta">Explore Our Work <span aria-hidden="true">→</span></Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-slate-300 sm:text-sm">
              <span className="flex items-center gap-2"><i className="hero-check">✓</i> Built around your requirements</span>
              <span className="flex items-center gap-2"><i className="hero-check">✓</i> Talk directly with our team</span>
            </div>
          </div>
          <HeroProductVisual />
        </div>
        <div className="hero-bottom-fade absolute inset-x-0 bottom-0 h-24" aria-hidden="true" />
      </section>

      <section className="relative z-10 border-b border-slate-100 bg-white py-8 sm:py-10" aria-labelledby="partners-heading">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <p id="partners-heading" className="text-[11px] font-bold tracking-[0.18em] text-slate-500 uppercase">Brands and teams we have worked with</p>
          <LogoMarquee />
        </div>
      </section>

      <section id="services" className="relative overflow-hidden bg-[#f7f8fc] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="section-kicker">What we do</span>
            <h2 className="section-heading">Technology services for your <span>next stage</span></h2>
            <p className="section-description">Choose a focused solution or bring us a challenge that crosses multiple disciplines.</p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coreServices.map((service, index) => (
              <Link key={service.id} href={service.href} className="service-card group">
                <div className={`service-icon bg-gradient-to-br ${service.accent}`}><span>{String(index + 1).padStart(2, "0")}</span></div>
                <h3>{service.title}</h3>
                <p>{service.subtitle}</p>
                <span className="service-card-link">Explore solution <i aria-hidden="true">↗</i></span>
              </Link>
            ))}
          </div>
          <div className="mt-9 text-center"><Link href="/services" className="text-sm font-bold text-indigo-700 transition hover:text-cyan-700">See all services <span aria-hidden="true">→</span></Link></div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28" aria-labelledby="work-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl"><span className="section-kicker">Selected work</span><h2 id="work-heading" className="section-heading !mt-3 text-left">Ideas made <span>real.</span></h2><p className="section-description !mx-0 !text-left">Explore selected projects and presentations from the PARTH CODEX portfolio.</p></div>
            <Link href="/portfolio" className="hidden rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-indigo-300 hover:text-indigo-700 sm:inline-flex">View all projects <span className="ml-2" aria-hidden="true">↗</span></Link>
          </div>
          <PortfolioSection showHeader={false} limit={3} />
          <div className="mt-8 text-center sm:hidden"><Link href="/portfolio" className="text-sm font-bold text-indigo-700">View all projects →</Link></div>
        </div>
      </section>

      <section className="bg-[#080d24] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-3xl text-center"><span className="section-kicker section-kicker-dark">A clear path forward</span><h2 className="section-heading section-heading-dark">From first conversation to <span>launch</span></h2><p className="section-description section-description-dark">A collaborative process keeps the work connected to your goals at every step.</p></Reveal>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {developmentProcess.slice(0, 4).map((step) => <div className="process-card" key={step.step}><span className="process-number">{String(step.step).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.desc}</p></div>)}
          </div>
          <div className="mt-14 grid gap-4 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {whyParthCodex.slice(0, 4).map((item) => <div key={item.title}><h3 className="text-sm font-bold text-white">{item.title}</h3><p className="mt-2 text-xs leading-5 text-slate-400">{item.desc}</p></div>)}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="final-cta-panel mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="final-cta-orb" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="section-kicker section-kicker-dark">Have a project in mind?</span>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl">Let’s make your next idea <span className="hero-title-gradient">happen.</span></h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">Tell us what you’re looking to build. We’ll discuss your goals and the right next steps.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/book-a-demo" className="hero-primary-cta">Book a Free Demo <span aria-hidden="true">↗</span></Link>
              <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="hero-secondary-cta">Chat on WhatsApp <span aria-hidden="true">↗</span></a>
            </div>
            <p className="mt-5 text-xs text-slate-400">Prefer a call? <a className="font-semibold text-cyan-200 hover:text-white" href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></p>
          </div>
        </div>
      </section>
    </div>
  );
}
