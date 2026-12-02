import type { Metadata } from "next";
import SolutionPageTemplate from "@/components/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "Web Development | PARTH CODEX – Software Solutions",
  description:
    "Business Websites, Corporate Websites, E-Commerce, Custom Web Apps, CRM & ERP Software, School Management & Admin Dashboards.",
};

export default function WebDevelopmentPage() {
  return (
    <SolutionPageTemplate
      badge="Web & Software Development"
      title="High-Performance Websites, SaaS & Enterprise Systems"
      subtitle="From conversion-focused corporate websites and e-commerce stores to custom CRM, ERP, school management, and admin dashboards."
      mockupKind="website"
      mockupTitle="Enterprise Web Platform"
      capabilities={[
        {
          title: "Business & Corporate Websites",
          desc: "Fast, SEO-friendly, pitch-deck-inspired websites designed to build instant authority and convert visitors.",
        },
        {
          title: "E-Commerce Websites",
          desc: "Custom storefronts with cart, coupons, payment gateways, order tracking, and inventory management.",
        },
        {
          title: "Custom Web Applications",
          desc: "Full-stack React & Next.js web portals engineered for complex workflows and high concurrency.",
        },
        {
          title: "CRM & ERP Software",
          desc: "Centralized lead management, sales pipelines, billing, HR, and operations dashboards.",
        },
        {
          title: "School & Management Software",
          desc: "Complete student, fee, attendance, exam, and parent portal management systems.",
        },
        {
          title: "Admin Dashboards",
          desc: "Clean, role-based analytics and operational control centers with real-time reporting.",
        },
      ]}
      deliverables={[
        "Next.js / React + Tailwind CSS Modern Frontend",
        "SEO Schema, Fast Core Web Vitals & Mobile Responsiveness",
        "Secure REST / GraphQL APIs & Database Architecture",
        "Role-Based Admin Control Panel",
        "Payment Gateway & WhatsApp Lead Integration",
        "Deployment & Technical Maintenance",
      ]}
    />
  );
}
