import type { Metadata } from "next";
import SolutionPageTemplate from "@/components/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "AI Digital Agency | PARTH CODEX – Software Solutions",
  description:
    "AI Chatbots, AI Voice Assistants, AI Agents, Business Automation, AI Integration, AI Content Solutions & Workflow Automation by PARTH CODEX.",
};

export default function AiDigitalAgencyPage() {
  return (
    <SolutionPageTemplate
      badge="AI Digital Agency"
      title="Autonomous AI Agents & Business Automation"
      subtitle="Deploy 24/7 AI chatbots, AI voice assistants, intelligent CRM pipelines, and custom workflow automation tailored to your operations."
      mockupKind="ai-automation"
      mockupTitle="AI Automation Dashboard"
      capabilities={[
        {
          title: "AI Chatbots",
          desc: "24/7 website and WhatsApp AI assistants trained on your products, pricing, and FAQs to qualify leads instantly.",
        },
        {
          title: "AI Voice Assistants",
          desc: "Natural-sounding AI voice agents for inbound support, appointment booking, and automated follow-up calls.",
        },
        {
          title: "Autonomous AI Agents",
          desc: "Multi-step AI agents that research, summarize, update CRMs, and trigger backend APIs automatically.",
        },
        {
          title: "Business & Workflow Automation",
          desc: "Connect your forms, WhatsApp, email, Google Sheets, and ERP to eliminate repetitive manual work.",
        },
        {
          title: "Custom AI Integration",
          desc: "Embed LLM intelligence, semantic search, and document parsing directly into your existing software.",
        },
        {
          title: "AI Content Solutions",
          desc: "Structured content pipelines for product catalogs, ad creatives, social media, and multilingual outreach.",
        },
      ]}
      deliverables={[
        "Custom-Trained AI Chatbot & WhatsApp Integration",
        "AI Voice & Lead Qualification Pipelines",
        "API & Webhook Automation Architecture",
        "Analytics Dashboard for Conversations & Conversions",
        "Secure Data Handling & Guardrails",
        "Ongoing Prompt & Model Optimization",
      ]}
    />
  );
}
