import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "@/data/siteData";
import BookDemoForm from "@/components/BookDemoForm";

export const metadata: Metadata = {
  title: "Contact Us | PARTH CODEX – Software Solutions",
  description:
    "Contact PARTH CODEX – Software Solutions. Call or WhatsApp 91137 98955 to discuss MLM software, AI automation, web, mobile, crypto, or gaming projects.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#04091A] text-slate-100">
      <section className="relative overflow-hidden border-b border-slate-800/80 py-14 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
              PARTH CODEX – SOFTWARE SOLUTIONS
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Let&apos;s Discuss Your{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Project
              </span>
            </h1>
            <p className="mt-3 text-base font-bold text-cyan-300">
              Call / WhatsApp: {CONTACT.phoneDisplay}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={CONTACT.phoneHref}
                className="rounded-xl bg-blue-600 px-6 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-blue-500"
              >
                Call Now
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-6 py-3 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/25"
              >
                WhatsApp Us
              </a>
              <Link
                href="/book-a-demo"
                className="rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 px-6 py-3 text-xs font-bold text-white transition hover:brightness-110"
              >
                Book a Demo
              </Link>
              <a
                href="#quote-form"
                className="rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3 text-xs font-bold text-white transition hover:border-cyan-400"
              >
                Get a Free Quote
              </a>
            </div>
          </div>

          <div id="quote-form" className="mx-auto mt-12 max-w-3xl">
            <BookDemoForm />
          </div>
        </div>
      </section>
    </div>
  );
}
