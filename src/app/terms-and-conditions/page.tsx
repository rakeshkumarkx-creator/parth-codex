import type { Metadata } from "next";
import { CONTACT } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Terms & Conditions | PARTH CODEX – AI & Software Agency",
  description:
    "Terms and Conditions for software development, AI automation, and digital agency services provided by PARTH CODEX.",
};

export default function TermsPage() {
  return (
    <div className="bg-white text-slate-900">
      <section className="bg-gradient-to-br from-[#04091A] via-[#091638] to-[#0B1D4A] py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            PARTH CODEX – AI &amp; Software Agency
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-6 px-4 py-12 text-sm leading-relaxed text-slate-700 sm:px-6">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            1. Scope of Services
          </h2>
          <p className="mt-2">
            All custom software, MLM platforms, AI automation, Web3, mobile app,
            and digital marketing engagements are governed by mutually agreed
            project scopes, milestones, and technical specifications.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            2. Legal Compliance
          </h2>
          <p className="mt-2">
            Clients are responsible for ensuring their business model,
            jurisdiction-specific regulations, and platform usage comply with
            applicable local and international laws.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            3. Support &amp; Enquiries
          </h2>
          <p className="mt-2">
            For project or support queries, reach PARTH CODEX via Call or
            WhatsApp at{" "}
            <strong className="text-blue-700">{CONTACT.phoneDisplay}</strong>.
          </p>
        </div>
      </section>
    </div>
  );
}
