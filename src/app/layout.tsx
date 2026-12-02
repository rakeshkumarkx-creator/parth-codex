import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "PARTH CODEX – Software Solutions | MLM, AI Agency, Web3 & Digital Marketing",
  description:
    "From MLM Software to AI Automation, Web Development, Crypto Platforms, Gaming & Digital Solutions — PARTH CODEX builds technology for modern businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap"
        />
      </head>
      <body
        className="flex min-h-screen flex-col overflow-x-hidden bg-[#04091A] text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
