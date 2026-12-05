import type { Metadata } from "next";
import MLMPlanLandingPage from "@/components/MLMPlanLandingPage";
import { mlmPlanPages } from "@/data/mlmPlans";
import { pageMetadata } from "@/data/seo";

export const metadata: Metadata = pageMetadata({
  path: "/matrix-mlm-software/",
  title: "Matrix MLM Software Development | PARTH CODEX",
  description:
    "Plan matrix MLM software with configurable width and depth, placement, spillover, cycle tracking, genealogy and commission reporting.",
});

export default function MatrixMLMSoftwarePage() {
  return <MLMPlanLandingPage plan={mlmPlanPages.matrix} />;
}
