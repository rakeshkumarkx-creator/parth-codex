import type { Metadata } from "next";
import BookDemoForm from "@/components/BookDemoForm";
import { CONTACT, workingProcess } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Book a Free Demo | PARTH CODEX – Software Solutions",
  description:
    "Schedule a live software demo for MLM Software, AI Automation, Web Development, Mobile Apps, Crypto & Web3, or Gaming Platforms with PARTH CODEX.",
};

export default function BookADemoPage() {
  return (
    <div className="bg-[#04091A] text-slate-100">
      <section className="relative overflow-hidden border-b border-slate-800/80 py-14 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
              Live Product Walkthrough
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Book a Free{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Software Demo
              </span>
            </h1>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              Tell us what you are building and pick a preferred date. We will
              walk you through live dashboards, architecture, and timeline.
            </p>
          </div>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <BookDemoForm />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="glass-card rounded-3xl border border-slate-800 p-6">
                <h2 className="text-lg font-extrabold text-white">
                  Direct Contact
                </h2>
                <p className="mt-2 text-xs text-slate-400">
                  Prefer an instant call or WhatsApp chat? Reach PARTH CODEX
                  directly:
                </p>
                <p className="mt-4 text-lg font-extrabold text-cyan-300">
                  Call / WhatsApp: {CONTACT.phoneDisplay}
                </p>
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={CONTACT.phoneHref}
                    className="flex-1 rounded-xl bg-blue-600 py-2.5 text-center text-xs font-bold text-white transition hover:bg-blue-500"
                  >
                    Call Now
                  </a>
                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 rounded-xl border border-emerald-500/40 bg-emerald-500/10 py-2.5 text-center text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/20"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>

              <div className="glass-card rounded-3xl border border-slate-800 p-6">
                <h2 className="text-lg font-extrabold text-white">
                  What Happens Next
                </h2>
                <div className="mt-4 space-y-3">
                  {workingProcess.slice(0, 4).map((w) => (
                    <div key={w.step} className="flex gap-3">
                      <span className="h-fit rounded-lg bg-blue-600/20 px-2 py-0.5 text-[11px] font-extrabold text-cyan-300">
                        {w.step}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-white">
                          {w.title}
                        </p>
                        <p className="text-[11px] text-slate-400">{w.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
