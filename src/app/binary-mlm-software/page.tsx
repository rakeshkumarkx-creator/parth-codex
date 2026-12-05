import type { Metadata } from "next";
import MLMPlanLandingPage from "@/components/MLMPlanLandingPage";
import { mlmPlanPages } from "@/data/mlmPlans";
import { pageMetadata } from "@/data/seo";

export const metadata: Metadata = pageMetadata({
  path: "/binary-mlm-software/",
  title: "Binary MLM Software Development | PARTH CODEX",
  description:
    "Explore binary MLM software for two-leg genealogy, configurable volume matching, carry-forward rules, member tools and commission review.",
});

export default function BinaryMLMSoftwarePage() {
  return <MLMPlanLandingPage plan={mlmPlanPages.binary} />;
}
