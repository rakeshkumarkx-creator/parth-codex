import Link from "next/link";
import { assetPath, CONTACT } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#030712] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img
            src={assetPath("/assets/brand/parth-codex-logo.jpg")}
            alt="PARTH CODEX – AI & Software Agency"
            className="h-11 w-auto rounded-lg object-contain"
          />
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-cyan-400">
            PARTH CODEX – AI &amp; Software Agency
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            We build powerful software, intelligent AI systems, digital
            platforms, and business solutions for modern companies.
          </p>
          <p className="mt-4 text-sm font-bold text-cyan-400">
            Call / WhatsApp: {CONTACT.phoneDisplay}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Solutions
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            <li>
              <Link href="/mlm-software" className="hover:text-cyan-400">
                MLM Solutions
              </Link>
            </li>
            <li>
              <Link href="/ai-digital-agency" className="hover:text-cyan-400">
                AI Solutions &amp; Automation
              </Link>
            </li>
            <li>
              <Link href="/web-development" className="hover:text-cyan-400">
                Website &amp; Software
              </Link>
            </li>
            <li>
              <Link
                href="/mobile-app-development"
                className="hover:text-cyan-400"
              >
                Mobile App Development
              </Link>
            </li>
            <li>
              <Link href="/crypto-web3" className="hover:text-cyan-400">
                Crypto &amp; Web3
              </Link>
            </li>
            <li>
              <Link href="/gaming-betting" className="hover:text-cyan-400">
                Gaming &amp; Entertainment
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Company &amp; Legal
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            <li>
              <Link href="/about" className="hover:text-cyan-400">
                About
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-cyan-400">
                Services
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="hover:text-cyan-400">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-cyan-400">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-cyan-400">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms-and-conditions"
                className="hover:text-cyan-400"
              >
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Connect &amp; Action
          </h3>
          <div className="mt-4 flex flex-col gap-3">
            <a
              href={CONTACT.phoneHref}
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-center text-xs font-bold text-white transition hover:bg-blue-500"
            >
              Call Now: {CONTACT.phoneDisplay}
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-center text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/20"
            >
              WhatsApp Us
            </a>
            <Link
              href="/book-a-demo"
              className="rounded-xl border border-slate-700 px-4 py-2.5 text-center text-xs font-bold text-slate-200 transition hover:bg-slate-900"
            >
              Book a Free Demo
            </Link>
          </div>
          <div className="mt-5 flex items-center gap-3 text-xs text-slate-400">
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-800 px-2.5 py-1 hover:border-cyan-500/40 hover:text-cyan-300"
            >
              WhatsApp
            </a>
            <Link
              href="/contact"
              className="rounded-lg border border-slate-800 px-2.5 py-1 hover:border-cyan-500/40 hover:text-cyan-300"
            >
              Enquiry Desk
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/80 px-4 py-5 text-center text-xs text-slate-500">
        © 2026 PARTH CODEX – AI &amp; Software Agency. All rights reserved.
      </div>
    </footer>
  );
}
