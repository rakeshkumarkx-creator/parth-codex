import type { Metadata } from "next";
import MLMPlanLandingPage from "@/components/MLMPlanLandingPage";
import { mlmPlanPages } from "@/data/mlmPlans";
import { pageMetadata } from "@/data/seo";

export const metadata: Metadata = pageMetadata({
  path: "/unilevel-mlm-software/",
  title: "Unilevel MLM Software Development | PARTH CODEX",
  description:
    "Build unilevel MLM software with level-based commissions, configurable depth, member genealogy, product volume and reporting workflows.",
});

export default function UnilevelMLMSoftwarePage() {
  return <MLMPlanLandingPage plan={mlmPlanPages.unilevel} />;
}
