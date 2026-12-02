import type { Metadata } from "next";
import ServicesDirectory from "@/components/ServicesDirectory";

export const metadata: Metadata = {
  title: "All Services | PARTH CODEX – Software Solutions",
  description:
    "Explore all services by PARTH CODEX: MLM Software, Web & Software Development, Crypto & Web3, Gaming, AI Digital Agency, Mobile Apps, Creative Marketing & Programming.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#04091A] text-slate-100">
      <section className="relative overflow-hidden border-b border-slate-800/80 py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
            Complete Services Directory
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Build &amp; Scale
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
            Filter by category to explore every software, AI, Web3, mobile,
            creative, and technical service we deliver.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <ServicesDirectory />
      </section>
    </div>
  );
}
