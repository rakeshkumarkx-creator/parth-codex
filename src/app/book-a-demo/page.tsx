import type { Metadata } from "next";
import BookDemoForm from "@/components/BookDemoForm";
import { CONTACT, developmentProcess } from "@/data/siteData";
import { pageMetadata } from "@/data/seo";

export const metadata: Metadata = pageMetadata({
  path: "/book-a-demo/",
  title: "Book an MLM Software Demo | PARTH CODEX India",
  description:
    "Discuss Binary, Unilevel, Matrix or custom MLM software requirements with PARTH CODEX. Share your plan and request a project scope discussion.",
});

export default function BookADemoPage() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04091A] via-[#091638] to-[#0B1D4A] py-14 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
            Live Product Walkthrough
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            READY TO BUILD YOUR{" "}
            <span className="text-cyan-400">NEXT PROJECT?</span>
          </h1>
          <p className="mt-3 text-sm text-slate-200 sm:text-base">
            Share your requirements below and we will walk you through relevant
            architectures, timelines, and live capabilities.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BookDemoForm />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-900">
                Direct Contact
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Prefer an instant call or WhatsApp chat? Reach PARTH CODEX
                directly:
              </p>
              <p className="mt-4 text-lg font-extrabold text-blue-700">
                Call / WhatsApp: {CONTACT.phoneDisplay}
              </p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={CONTACT.phoneHref}
                  className="flex-1 rounded-xl bg-blue-600 py-2.5 text-center text-xs font-bold text-white transition hover:bg-blue-700"
                >
                  Call Now
                </a>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 rounded-xl border border-emerald-600 bg-emerald-50 py-2.5 text-center text-xs font-bold text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-900">
                Our Development Process
              </h2>
              <div className="mt-4 space-y-3">
                {developmentProcess.slice(0, 5).map((w) => (
                  <div key={w.step} className="flex gap-3">
                    <span className="h-fit rounded-lg bg-blue-50 px-2 py-0.5 text-[11px] font-extrabold text-blue-700">
                      {w.step}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        {w.title}
                      </p>
                      <p className="text-[11px] text-slate-600">{w.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
