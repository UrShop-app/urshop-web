/**
 * Public plan data for /pricing.
 *
 * Source of truth: the approved plan catalog in Ecommerce-admin
 * (`src/features/subscription-plans/model/plan-catalog.ts`), enforced by urshop-backend
 * (`src/modules/subscriptions/plans.ts`). Copied by hand because the repos deploy separately:
 * change a price or limit there first, then here.
 */
export type PlanId = "freeTrial" | "starter" | "growth" | "scale";

export type Plan = {
  id: PlanId;
  name: string;
  /** Monthly price in whole BDT. 0 = free trial. */
  monthlyPrice: number;
  tagline: string;
  popular?: boolean;
  /** One-line card bullets. */
  highlights: ReadonlyArray<string>;
};

export const TRIAL_DAYS = 30;

export const plans: ReadonlyArray<Plan> = [
  {
    id: "freeTrial",
    name: "Free Trial",
    monthlyPrice: 0,
    tagline: "Try UrShop before you pay",
    highlights: ["Up to 50 products", "1 staff account", "1 Page Builder page", "Cash on delivery"],
  },
  {
    id: "starter",
    name: "Starter",
    monthlyPrice: 550,
    tagline: "For new and small businesses",
    highlights: [
      "Up to 300 products",
      "2 staff accounts",
      "Your own domain",
      "bKash payments",
      "Blog, Meta Pixel and GTM",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    monthlyPrice: 1050,
    tagline: "For growing businesses",
    popular: true,
    highlights: [
      "Up to 1,500 products",
      "5 staff accounts",
      "Abandoned checkout recovery",
      "Secure COD and all 3 couriers",
      "SMS campaigns and advanced analytics",
      "1,000 AI credits a month",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    monthlyPrice: 2250,
    tagline: "For established brands",
    highlights: [
      "Unlimited products",
      "10 staff accounts",
      "Wholesale selling",
      "Full AI suite",
      "10,000 AI credits a month",
    ],
  },
];

export type ComparisonValue = boolean | string;

export type ComparisonRow = {
  label: string;
  /** Values in plan order: Free Trial, Starter, Growth, Scale. */
  values: readonly [ComparisonValue, ComparisonValue, ComparisonValue, ComparisonValue];
};

export type ComparisonGroup = { title: string; rows: ReadonlyArray<ComparisonRow> };

export const comparison: ReadonlyArray<ComparisonGroup> = [
  {
    title: "Store",
    rows: [
      { label: "Products", values: ["50", "300", "1,500", "Unlimited"] },
      { label: "Page Builder pages", values: ["1", "3", "10", "20"] },
      { label: "Custom domain", values: [false, true, true, true] },
      { label: "Bulk product import & export", values: [false, false, true, true] },
      { label: "Customer accounts & wishlist", values: [false, false, true, true] },
    ],
  },
  {
    title: "Payments & delivery",
    rows: [
      { label: "Cash on delivery", values: [true, true, true, true] },
      { label: "bKash payments", values: [false, true, true, true] },
      { label: "Secure COD", values: [false, false, true, true] },
      { label: "Courier integrations", values: ["1", "1", "All 3", "All 3"] },
      { label: "Bulk courier booking", values: [false, false, true, true] },
    ],
  },
  {
    title: "Marketing & analytics",
    rows: [
      { label: "Blog", values: [false, true, true, true] },
      { label: "Meta Pixel & Google Tag Manager", values: [false, true, true, true] },
      { label: "Server-side Meta & TikTok Pixel", values: [false, false, true, true] },
      { label: "Abandoned checkout recovery", values: [false, false, true, true] },
      { label: "SMS campaigns", values: [false, false, true, true] },
      { label: "Advanced analytics", values: [false, false, true, true] },
    ],
  },
  {
    title: "AI",
    rows: [
      { label: "AI credits per month", values: [false, false, "1,000", "10,000"] },
      { label: "AI product descriptions & blog", values: [false, false, true, true] },
      { label: "AI reviews, reports & Store Assistant", values: [false, false, false, true] },
    ],
  },
  {
    title: "Team & support",
    rows: [
      { label: "Staff accounts", values: ["1", "2", "5", "10"] },
      { label: "Wholesale / B2B selling", values: [false, false, false, true] },
      { label: "Support", values: ["Standard", "Standard", "Priority", "Highest priority"] },
    ],
  },
];
