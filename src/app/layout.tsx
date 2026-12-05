import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { SITE_NAME, SITE_URL } from "@/data/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: "PARTH CODEX | Software, Direct Selling & Digital Products",
  description:
    "PARTH CODEX builds custom MLM and direct-selling platforms, AI automation, web and mobile applications, and digital products for businesses.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    title: "PARTH CODEX | Software, Direct Selling & Digital Products",
    description:
      "Custom MLM and direct-selling platforms, AI automation, web and mobile applications, and digital products.",
    images: [{ url: "/assets/hero/mlm-platform-hero.webp", alt: "PARTH CODEX software platform illustration" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PARTH CODEX | Software, Direct Selling & Digital Products",
    description:
      "Custom MLM and direct-selling platforms, AI automation, web and mobile applications, and digital products.",
    images: ["/assets/hero/mlm-platform-hero.webp"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/assets/brand/parth-codex-logo.jpg`,
  telephone: "+919113798955",
  description:
    "Software and digital product development agency focused on MLM and direct-selling platforms, AI automation, web and mobile applications.",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
