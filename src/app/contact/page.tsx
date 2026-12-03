import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "@/data/siteData";
import BookDemoForm from "@/components/BookDemoForm";

export const metadata: Metadata = {
  title: "Contact Us | PARTH CODEX – AI & Software Agency",
  description:
    "Contact PARTH CODEX – AI & Software Agency. Call or WhatsApp 91137 98955 to discuss MLM software, AI automation, web, mobile, crypto, or gaming projects.",
};

export default function ContactPage() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04091A] via-[#091638] to-[#0B1D4A] py-14 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
            PARTH CODEX – AI &amp; SOFTWARE AGENCY
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Let&apos;s Discuss Your{" "}
            <span className="text-cyan-400">Project</span>
          </h1>
          <p className="mt-3 text-base font-bold text-cyan-300">
            Call / WhatsApp: {CONTACT.phoneDisplay}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={CONTACT.phoneHref}
              className="rounded-full bg-blue-600 px-6 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-blue-500"
            >
              Call Now
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-emerald-400/50 bg-emerald-500/15 px-6 py-3 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/25"
            >
              WhatsApp Us
            </a>
            <Link
              href="/book-a-demo"
              className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-xs font-bold text-white transition hover:brightness-110"
            >
              Book a Free Demo
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <BookDemoForm />
      </section>
    </div>
  );
}
