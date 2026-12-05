"use client";

import Link from "next/link";
import { useState } from "react";
import { assetPath, CONTACT } from "@/data/siteData";

const solutionLinks = [
  { label: "MLM Software", href: "/mlm-software" },
  { label: "MLM Plan Types", href: "/mlm-plans" },
  { label: "AI Solutions & Automation", href: "/ai-digital-agency" },
  { label: "Website & Software", href: "/web-development" },
  { label: "Mobile App Development", href: "/mobile-app-development" },
  { label: "Crypto & Web3", href: "/crypto-web3" },
  { label: "Gaming & Entertainment", href: "/gaming-betting" },
  { label: "Investor Decks & PDFs", href: "/presentations" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/90 bg-[#04091A]/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <img
            src={assetPath("/assets/brand/parth-codex-logo.jpg")}
            alt="PARTH CODEX – AI & Software Agency"
            className="h-9 w-auto rounded-lg object-contain sm:h-11"
          />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 text-sm font-semibold text-slate-200 lg:flex"
        >
          <Link href="/" className="transition hover:text-cyan-400">
            Home
          </Link>
          <Link href="/services" className="transition hover:text-cyan-400">
            Services
          </Link>

          {/* Solutions Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={solutionsOpen}
              aria-haspopup="true"
              onClick={() => setSolutionsOpen((o) => !o)}
              onBlur={() => setTimeout(() => setSolutionsOpen(false), 180)}
              className="flex cursor-pointer items-center gap-1 transition hover:text-cyan-400"
            >
              <span>Solutions</span>
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {solutionsOpen && (
              <div className="absolute left-0 mt-3 w-64 rounded-2xl border border-slate-800 bg-[#081028] p-2 shadow-2xl">
                {solutionLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-blue-600/20 hover:text-cyan-300"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/portfolio" className="transition hover:text-cyan-400">
            Projects / Portfolio
          </Link>
          <Link href="/about" className="transition hover:text-cyan-400">
            About
          </Link>
          <Link href="/contact" className="transition hover:text-cyan-400">
            Contact
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={CONTACT.phoneHref}
            className="rounded-xl border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
          >
            {CONTACT.phoneDisplay}
          </a>
          <Link
            href="/book-a-demo"
            className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110"
          >
            Book a Demo →
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((o) => !o)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-700 text-slate-200 lg:hidden"
        >
          {mobileOpen ? (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-slate-800 bg-[#04091A] px-4 py-4 lg:hidden">
          <div className="grid gap-1 text-sm font-semibold text-slate-200">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 hover:bg-slate-900"
            >
              Home
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 hover:bg-slate-900"
            >
              Services
            </Link>
            {solutionLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-5 py-2 text-xs text-cyan-300 hover:bg-slate-900"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/portfolio"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 hover:bg-slate-900"
            >
              Projects / Portfolio
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 hover:bg-slate-900"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 hover:bg-slate-900"
            >
              Contact
            </Link>
            <div className="mt-3 flex gap-2">
              <a
                href={CONTACT.phoneHref}
                className="flex-1 rounded-xl border border-slate-700 py-2.5 text-center text-xs font-bold text-white"
              >
                Call {CONTACT.phoneDisplay}
              </a>
              <Link
                href="/book-a-demo"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-2.5 text-center text-xs font-bold text-white"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
