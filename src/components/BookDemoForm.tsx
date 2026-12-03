"use client";

import { useState } from "react";
import {
  allServiceOptions,
  CONTACT,
  projectBudgetOptions,
} from "@/data/siteData";

interface FormState {
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  service: string;
  budget: string;
  details: string;
  websiteHp: string; // Honeypot spam protection
}

const initialForm: FormState = {
  name: "",
  company: "",
  email: "",
  whatsapp: "",
  service: allServiceOptions[0],
  budget: projectBudgetOptions[4],
  details: "",
  websiteHp: "",
};

export default function BookDemoForm({
  defaultService,
}: {
  defaultService?: string;
}) {
  const [form, setForm] = useState<FormState>({
    ...initialForm,
    service: defaultService || initialForm.service,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    id: string;
    message: string;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = (): string | null => {
    if (form.websiteHp.trim().length > 0) {
      return "Spam check triggered. Submission blocked.";
    }
    if (form.name.trim().length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return "Please enter a valid email address.";
    }
    const digits = form.whatsapp.replace(/\D/g, "");
    if (digits.length < 8) {
      return "Please enter a valid WhatsApp / mobile number.";
    }
    if (!form.service) {
      return "Please select the required service.";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.name,
          company: form.company,
          email: form.email,
          mobile: form.whatsapp,
          service: form.service,
          budget: form.budget,
          description: form.details,
          websiteHp: form.websiteHp,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          data.error ||
            "No backend endpoint is active on static hosting—please send directly on WhatsApp below."
        );
      } else {
        setResult({
          id: data.id,
          message: data.message,
        });
      }
    } catch {
      setError(
        "Static hosting detected (no live /api/enquiry server). Use the WhatsApp button below to send your enquiry directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappPrefilledUrl = `https://wa.me/919113798955?text=${encodeURIComponent(
    `Hello PARTH CODEX, I would like to book a demo / request a quote.\nName: ${form.name || "-"}\nCompany: ${form.company || "-"}\nEmail: ${form.email || "-"}\nWhatsApp: ${form.whatsapp || "-"}\nService Required: ${form.service}\nProject Budget: ${form.budget}\nProject Details: ${form.details || "-"}`
  )}`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl sm:p-8"
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteHp">Leave this empty</label>
        <input
          id="websiteHp"
          name="websiteHp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.websiteHp}
          onChange={handleChange}
        />
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
          Book a Free Demo / Request a Quote
        </h2>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm">
          Fill in your project details below. On full-stack deployments,
          enquiries are logged via `/api/enquiry`; on static hosting, use the
          direct WhatsApp dispatch button.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-900"
        >
          <p>{error}</p>
          <a
            href={whatsappPrefilledUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
          >
            Send Enquiry on WhatsApp →
          </a>
        </div>
      )}

      {result && (
        <div
          role="status"
          className="mb-5 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-xs text-slate-800"
        >
          <p className="font-bold text-blue-700">Reference ID: {result.id}</p>
          <p className="mt-1 leading-relaxed">{result.message}</p>
          <a
            href={whatsappPrefilledUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
          >
            Send Details on WhatsApp Now →
          </a>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-xs font-bold text-slate-700"
          >
            Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-600 focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-1.5 block text-xs font-bold text-slate-700"
          >
            Company Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={form.company}
            onChange={handleChange}
            placeholder="Your company / brand"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-600 focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-bold text-slate-700"
          >
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-600 focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="whatsapp"
            className="mb-1.5 block text-xs font-bold text-slate-700"
          >
            WhatsApp Number *
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            required
            value={form.whatsapp}
            onChange={handleChange}
            placeholder="+91 91137 98955"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-600 focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="service"
            className="mb-1.5 block text-xs font-bold text-slate-700"
          >
            Service Required *
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white"
          >
            {allServiceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="budget"
            className="mb-1.5 block text-xs font-bold text-slate-700"
          >
            Project Budget
          </label>
          <select
            id="budget"
            name="budget"
            value={form.budget}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white"
          >
            {projectBudgetOptions.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="details"
          className="mb-1.5 block text-xs font-bold text-slate-700"
        >
          Project Details
        </label>
        <textarea
          id="details"
          name="details"
          rows={4}
          value={form.details}
          onChange={handleChange}
          placeholder="Tell us about your requirements, compensation plan, timeline, or goals..."
          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-600 focus:bg-white"
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:brightness-110 disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Book a Free Demo →"}
        </button>
        <a
          href={whatsappPrefilledUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl border border-emerald-600 bg-emerald-50 px-6 py-3.5 text-center text-sm font-bold text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
        >
          WhatsApp ({CONTACT.phoneDisplay})
        </a>
      </div>
    </form>
  );
}
