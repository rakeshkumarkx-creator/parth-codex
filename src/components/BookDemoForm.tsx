"use client";

import { useState } from "react";
import { allServiceOptions, CONTACT } from "@/data/siteData";

interface FormState {
  fullName: string;
  mobile: string;
  email: string;
  company: string;
  service: string;
  description: string;
  demoDate: string;
}

const initialForm: FormState = {
  fullName: "",
  mobile: "",
  email: "",
  company: "",
  service: allServiceOptions[0],
  description: "",
  demoDate: "",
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
    if (form.fullName.trim().length < 2) {
      return "Please enter your full name (at least 2 characters).";
    }
    const digits = form.mobile.replace(/\D/g, "");
    if (digits.length < 8) {
      return "Please enter a valid mobile / WhatsApp number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return "Please enter a valid email address.";
    }
    if (!form.service) {
      return "Please select the required software or service.";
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
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to save enquiry. Please try WhatsApp.");
      } else {
        setResult({
          id: data.id,
          message: data.message,
        });
      }
    } catch {
      setError("Network error while contacting server. Please use WhatsApp or Call.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappPrefilledUrl = `https://wa.me/919113798955?text=${encodeURIComponent(
    `Hello PARTH CODEX, I would like to book a demo.\nName: ${form.fullName || "-"}\nMobile: ${form.mobile || "-"}\nEmail: ${form.email || "-"}\nCompany: ${form.company || "-"}\nService: ${form.service}\nPreferred Date: ${form.demoDate || "Flexible"}\nDetails: ${form.description || "-"}`
  )}`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-card rounded-3xl border border-slate-800 p-6 shadow-2xl sm:p-8"
    >
      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-white sm:text-2xl">
          Schedule Your Live Software Demo
        </h2>
        <p className="mt-1 text-xs text-slate-400 sm:text-sm">
          Fill in your project details below. Enquiries are saved to our server
          log and can also be sent directly to WhatsApp.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-300"
        >
          {error}
        </div>
      )}

      {result && (
        <div
          role="status"
          className="mb-5 rounded-2xl border border-cyan-500/40 bg-cyan-500/10 p-4 text-xs text-cyan-200"
        >
          <p className="font-bold text-cyan-300">
            Reference ID: {result.id}
          </p>
          <p className="mt-1 leading-relaxed">{result.message}</p>
          <a
            href={whatsappPrefilledUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
          >
            Send Details on WhatsApp Now →
          </a>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-xs font-bold text-slate-300"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={handleChange}
            placeholder="e.g. Rahul Sharma"
            className="w-full rounded-xl border border-slate-700 bg-[#050B1F] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
          />
        </div>

        <div>
          <label
            htmlFor="mobile"
            className="mb-1.5 block text-xs font-bold text-slate-300"
          >
            Mobile / WhatsApp Number *
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            required
            value={form.mobile}
            onChange={handleChange}
            placeholder="e.g. +91 91137 98955"
            className="w-full rounded-xl border border-slate-700 bg-[#050B1F] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-bold text-slate-300"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-slate-700 bg-[#050B1F] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-1.5 block text-xs font-bold text-slate-300"
          >
            Company Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={form.company}
            onChange={handleChange}
            placeholder="Your Company / Brand"
            className="w-full rounded-xl border border-slate-700 bg-[#050B1F] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
          />
        </div>

        <div>
          <label
            htmlFor="service"
            className="mb-1.5 block text-xs font-bold text-slate-300"
          >
            Required Software / Service *
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700 bg-[#050B1F] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
          >
            {allServiceOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-[#050B1F]">
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="demoDate"
            className="mb-1.5 block text-xs font-bold text-slate-300"
          >
            Preferred Demo Date
          </label>
          <input
            id="demoDate"
            name="demoDate"
            type="date"
            value={form.demoDate}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700 bg-[#050B1F] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="description"
          className="mb-1.5 block text-xs font-bold text-slate-300"
        >
          Project Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={form.description}
          onChange={handleChange}
          placeholder="Tell us about your business plan, target users, features, or timeline..."
          className="w-full rounded-xl border border-slate-700 bg-[#050B1F] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400"
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 disabled:opacity-60"
        >
          {submitting ? "Recording Enquiry..." : "Book Free Demo →"}
        </button>
        <a
          href={whatsappPrefilledUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3.5 text-center text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/20"
        >
          WhatsApp ({CONTACT.phoneDisplay})
        </a>
      </div>
    </form>
  );
}
