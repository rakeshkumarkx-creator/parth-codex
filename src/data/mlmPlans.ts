export interface MLMPlanPageData {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  model: string;
  workflows: { title: string; description: string }[];
  configure: { title: string; description: string }[];
  questions: { question: string; answer: string }[];
}

export const mlmPlanPages: Record<string, MLMPlanPageData> = {
  binary: {
    slug: "binary-mlm-software",
    name: "Binary MLM Software",
    title: "Binary MLM Software Built Around Your Rules",
    description:
      "Plan and build binary MLM software with configurable two-leg genealogy, volume matching, carry-forward rules, member tools and payout review.",
    intro:
      "A binary plan organizes each member’s team into two primary legs. The software needs to represent your placement rules, qualifying volume, matching logic and payout controls consistently across the member and admin experiences.",
    model:
      "The platform can map sponsor relationships into left and right branches, record qualified activity, and calculate the commissions defined by your plan configuration.",
    workflows: [
      { title: "Placement and genealogy", description: "Record sponsor relationships, placement choice and the two-leg tree with clear member and admin views." },
      { title: "Volume rules", description: "Configure how eligible orders or activity contribute to each leg and how carry-forward or caps are handled." },
      { title: "Commission review", description: "Present the configured match, qualification and payout calculations for review and audit." },
    ],
    configure: [
      { title: "Placement policy", description: "Define who can place a new member and which placement controls administrators can use." },
      { title: "Volume eligibility", description: "Specify qualifying products, order states, periods and adjustments before calculations run." },
      { title: "Matching and limits", description: "Set the matching basis, payout frequency, caps, carry-forward and exception handling." },
      { title: "Member visibility", description: "Show each member the team structure, qualifying activity and commission statements they are allowed to view." },
    ],
    questions: [
      { question: "What does binary MLM software manage?", answer: "It can manage a two-leg genealogy, member placement, eligible volume, configured matching rules, commission statements and administrative review." },
      { question: "Can binary carry-forward and capping rules be customized?", answer: "Those rules can be specified during discovery and represented in the software design. The exact calculation must match the plan approved by the business." },
      { question: "Can a binary platform include products and orders?", answer: "Yes. Product, order, volume-credit and member workflows can be connected when those are part of the requirements." },
    ],
  },
  unilevel: {
    slug: "unilevel-mlm-software",
    name: "Unilevel MLM Software",
    title: "Unilevel MLM Software for Level-Based Plans",
    description:
      "Build unilevel MLM software with configurable member genealogy, commission levels, qualification rules, product volume and reporting.",
    intro:
      "A unilevel structure places a member’s personally sponsored team across one frontline, then organizes the wider network by levels. Software should make depth, eligibility and commission rules easy to configure and explain.",
    model:
      "The platform can represent a sponsor tree, calculate level-based commissions from eligible activity, and surface the relevant team and statement details to members and administrators.",
    workflows: [
      { title: "Sponsor tree", description: "Show direct referrals and deeper levels with useful filters for members and operations teams." },
      { title: "Level qualification", description: "Define how a member qualifies for each commission level and how changes affect a period." },
      { title: "Commission statements", description: "Show source activity, rule application, adjustments and payout status in a traceable view." },
    ],
    configure: [
      { title: "Level depth", description: "Set the number of commission levels and the rules that apply at each depth." },
      { title: "Eligibility conditions", description: "Connect rank, order, activity or other approved requirements to the level rules." },
      { title: "Product volume", description: "Map eligible products and orders to the volume or points used in commission calculations." },
      { title: "Reporting access", description: "Choose which member, admin and finance roles can see network and statement data." },
    ],
    questions: [
      { question: "How is a unilevel plan different from a binary plan?", answer: "A unilevel structure places direct referrals across one frontline and commonly calculates commissions by depth. A binary structure organizes a member’s team into two primary legs. Each business defines its own detailed rules." },
      { question: "Can the level depth be changed?", answer: "The depth and related qualification rules can be part of the configuration. Changes should be versioned and reviewed against the business’s plan policy." },
      { question: "Can unilevel software connect with an online store?", answer: "Product, order, payment and volume workflows can be included when required and when the relevant systems are available for integration." },
    ],
  },
  matrix: {
    slug: "matrix-mlm-software",
    name: "Matrix MLM Software",
    title: "Matrix MLM Software with Configurable Width and Depth",
    description:
      "Design matrix MLM software with configurable width, depth, placement, spillover, cycle tracking, member genealogy and commission reporting.",
    intro:
      "A matrix plan applies defined width and depth limits to a member’s organization. The platform needs to show how positions are filled, how placement is controlled and what events trigger a cycle or commission.",
    model:
      "The software can represent a configured matrix, record placement and spillover according to business rules, and provide a shared view of member progress and administrative actions.",
    workflows: [
      { title: "Matrix structure", description: "Display positions by row and depth, with placement history and the applicable plan version." },
      { title: "Placement and spillover", description: "Apply defined placement controls and make spillover behavior visible to authorized roles." },
      { title: "Cycle tracking", description: "Record cycle events, qualification checks and associated commission statements for review." },
    ],
    configure: [
      { title: "Width and depth", description: "Define the matrix dimensions and which rules apply at each level." },
      { title: "Position assignment", description: "Specify manual or automated placement rules, permissions and exception handling." },
      { title: "Spillover behavior", description: "Document how additional placements are assigned and displayed in the genealogy." },
      { title: "Cycle conditions", description: "Set the event, qualification and reporting behavior for each cycle type in the plan." },
    ],
    questions: [
      { question: "Can matrix MLM software support different matrix sizes?", answer: "Width and depth can be defined as configuration when the plan requires it. The exact dimensions and cycle rules should be agreed before implementation." },
      { question: "What is spillover in a matrix plan?", answer: "Spillover describes how a placement outside a member’s immediate available positions is assigned under a plan’s rules. The software should make those assignments explainable and traceable." },
      { question: "Can matrix and other plan types run together?", answer: "A platform can be designed for multiple plan rules, but the requirements, member experience and reporting need to be specified for each supported plan." },
    ],
  },
};

export const planGuideItems = [
  { name: "Binary", slug: "binary-mlm-software", summary: "Two primary legs, with business-defined placement, volume matching and carry-forward rules." },
  { name: "Unilevel", slug: "unilevel-mlm-software", summary: "A sponsor tree organized by levels, with configurable depth and eligibility." },
  { name: "Matrix", slug: "matrix-mlm-software", summary: "Defined width and depth, placement controls, spillover behavior and cycle tracking." },
  { name: "Board or cycling", summary: "Position-based workflows where entry, movement and cycle conditions need clear tracking." },
  { name: "Generation", summary: "Depth or leadership groups with commission rules defined by the company’s plan." },
  { name: "Hybrid", summary: "A combination of plan mechanics that needs explicit calculation, qualification and reporting rules." },
  { name: "Product-based direct selling", summary: "Product catalogue, orders, volume credit, repurchase and member account workflows." },
];
