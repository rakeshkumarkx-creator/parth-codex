import Link from "next/link";
import { assetPath, CONTACT } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#030712] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img
            src={assetPath("/images/parth-codex-logo.jpg")}
            alt="PARTH CODEX Software Solutions"
            className="h-11 w-auto rounded-lg object-contain"
          />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Custom MLM Software, AI Automation, Web &amp; Mobile Apps, Crypto
            &amp; Web3, Gaming Platforms, and Digital Growth Solutions.
          </p>
          <p className="mt-4 text-sm font-bold text-cyan-400">
            Call / WhatsApp: {CONTACT.phoneDisplay}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Core Solutions
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            <li><Link href="/mlm-software" className="hover:text-cyan-400">MLM Software</Link></li>
            <li><Link href="/ai-digital-agency" className="hover:text-cyan-400">AI Digital Agency</Link></li>
            <li><Link href="/web-development" className="hover:text-cyan-400">Web Development</Link></li>
            <li><Link href="/mobile-app-development" className="hover:text-cyan-400">Mobile App Development</Link></li>
            <li><Link href="/crypto-web3" className="hover:text-cyan-400">Crypto &amp; Web3</Link></li>
            <li><Link href="/gaming-betting" className="hover:text-cyan-400">Gaming &amp; Betting</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Company
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            <li><Link href="/" className="hover:text-cyan-400">Home</Link></li>
            <li><Link href="/about" className="hover:text-cyan-400">About Us</Link></li>
            <li><Link href="/services" className="hover:text-cyan-400">All Services</Link></li>
            <li><Link href="/portfolio" className="hover:text-cyan-400">Portfolio</Link></li>
            <li><Link href="/book-a-demo" className="hover:text-cyan-400">Book a Demo</Link></li>
            <li><Link href="/contact" className="hover:text-cyan-400">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Direct Action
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
              className="rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-center text-xs font-bold text-cyan-300 transition hover:bg-cyan-500/20"
            >
              WhatsApp Us
            </a>
            <Link
              href="/book-a-demo"
              className="rounded-xl border border-slate-700 px-4 py-2.5 text-center text-xs font-bold text-slate-200 transition hover:bg-slate-900"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/80 px-4 py-5 text-center text-xs text-slate-500">
        © 2026 PARTH CODEX – Software Solutions. All rights reserved.
      </div>
    </footer>
  );
}
