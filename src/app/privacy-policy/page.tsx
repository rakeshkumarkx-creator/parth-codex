import type { Metadata } from "next";
import { CONTACT } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Privacy Policy | PARTH CODEX – AI & Software Agency",
  description:
    "Privacy Policy for PARTH CODEX – AI & Software Agency regarding enquiry data, communications, and client confidentiality.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white text-slate-900">
      <section className="bg-gradient-to-br from-[#04091A] via-[#091638] to-[#0B1D4A] py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            PARTH CODEX – AI &amp; Software Agency
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-6 px-4 py-12 text-sm leading-relaxed text-slate-700 sm:px-6">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you submit a demo booking or project enquiry form on PARTH
            CODEX, we collect only the contact and project details you
            voluntarily provide (such as Name, Company Name, Email, WhatsApp
            Number, Service Required, Project Budget, and Project Details).
          </p>
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            2. How We Use Information
          </h2>
          <p className="mt-2">
            Submitted information is used solely to respond to your software
            development, AI automation, or consulting enquiry and to schedule
            requested product demonstrations. We do not sell or rent client
            contact information to third parties.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            3. Contact for Privacy Requests
          </h2>
          <p className="mt-2">
            To request updates or deletion of your enquiry details, contact
            PARTH CODEX via Call or WhatsApp at{" "}
            <strong className="text-blue-700">{CONTACT.phoneDisplay}</strong>.
          </p>
        </div>
      </section>
    </div>
  );
}
