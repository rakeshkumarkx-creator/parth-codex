import type { Metadata } from "next";
import SolutionPageTemplate from "@/components/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "MLM Software | PARTH CODEX – Software Solutions",
  description:
    "Custom Binary, Unilevel, Matrix, Board, Generation, Hybrid, ROI & Product-Based MLM Software with E-Wallet, Commission & E-Commerce integration.",
};

export default function MlmSoftwarePage() {
  return (
    <SolutionPageTemplate
      badge="MLM & Direct Selling Software"
      title="Enterprise MLM & Network Marketing Platforms"
      subtitle="Custom-engineered Binary, Unilevel, Matrix, Board, Generation, Hybrid, ROI, and Product-Based MLM software with automated E-Wallet & commission engines."
      mockupKind="mlm-dashboard"
      mockupTitle="MLM Software Dashboard"
      capabilities={[
        {
          title: "Binary & Unilevel MLM Software",
          desc: "Precision left/right leg matching, carry-forward logic, capping rules, and unlimited width level commission payouts.",
        },
        {
          title: "Matrix & Board Plan Software",
          desc: "Configurable 2x2, 3x3, forced matrix spillover, auto-cycling boards, and automated rank upgrades.",
        },
        {
          title: "Generation & Hybrid MLM",
          desc: "Combine multiple compensation plans with deep generation overrides, leadership pools, and rank bonuses.",
        },
        {
          title: "ROI / Investment Plan Software",
          desc: "Automated daily/weekly yield scheduling, maturity rules, compounding options, and withdrawal queues.",
        },
        {
          title: "Product-Based MLM & Repurchase",
          desc: "Full e-commerce storefront with BV/PV calculation, franchise inventory, GST invoicing, and order tracking.",
        },
        {
          title: "E-Wallet & Commission Management",
          desc: "Real-time member ledger, E-Pin generation, KYC verification, TDS deductions, and payout audit logs.",
        },
      ]}
      deliverables={[
        "Member Dashboard + Interactive Genealogy Tree",
        "Super Admin Control Panel with Role Permissions",
        "Automated Payout & Commission Calculation Engine",
        "E-Wallet, E-Pin & Payment Gateway Integration",
        "Mobile-First Responsive UI (Android & iOS Ready)",
        "Dedicated Post-Launch Technical Support",
      ]}
    />
  );
}
