import type { Metadata } from "next";
import SolutionPageTemplate from "@/components/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "Mobile App Development | PARTH CODEX – Software Solutions",
  description:
    "Android Applications, iOS Applications, Business Mobile Apps & Custom Mobile Applications engineered by PARTH CODEX.",
};

export default function MobileAppDevelopmentPage() {
  return (
    <SolutionPageTemplate
      badge="Mobile App Development"
      title="Native & Cross-Platform Android & iOS Apps"
      subtitle="Fast, intuitive mobile applications built for distributors, customers, on-demand services, and enterprise teams."
      mockupKind="mobile-app"
      mockupTitle="Mobile App Experience"
      capabilities={[
        {
          title: "Android Applications",
          desc: "Play Store-ready Android apps optimized for smooth performance across budget and flagship devices.",
        },
        {
          title: "iOS Applications",
          desc: "Sleek, Apple HIG-compliant iPhone and iPad apps built for speed, security, and reliability.",
        },
        {
          title: "Business Mobile Apps",
          desc: "Field force, distributor, CRM, booking, and e-commerce companion apps synced with your web backend.",
        },
        {
          title: "Custom Applications",
          desc: "Tailored mobile products with real-time chat, push notifications, GPS, wallets, and biometric auth.",
        },
        {
          title: "Unified API Backend",
          desc: "Single scalable backend powering your mobile apps and web admin dashboard simultaneously.",
        },
        {
          title: "App Store & Play Store Launch",
          desc: "End-to-end build signing, store listing assets, compliance checks, and release management.",
        },
      ]}
      deliverables={[
        "Android APK / AAB & iOS App Builds",
        "Push Notifications & Deep Linking",
        "Secure JWT / Biometric Authentication",
        "Real-Time Sync with Web Admin Panel",
        "Responsive UI Across All Screen Sizes",
        "Post-Launch Updates & Crash Monitoring",
      ]}
    />
  );
}
