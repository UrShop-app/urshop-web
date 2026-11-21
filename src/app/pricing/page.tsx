import { AmbientBackdrop } from "@/components/layout/ambient-backdrop";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PricingClosingCta } from "@/components/pricing/closing-cta";
import { PricingComparison } from "@/components/pricing/comparison";
import { PricingHero } from "@/components/pricing/hero";
import { PricingPlans } from "@/components/pricing/plans";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/pricing",
  title: "Pricing | UrShop",
  description:
    "UrShop plans for Bangladeshi online stores: Free Trial, Starter, Growth and Scale. Every plan starts with a 30-day trial.",
});

export default function PricingPage() {
  return (
    // `overflow-x-clip` (not hidden) keeps the root the scroll container for `.reveal`.
    <div className="relative overflow-x-clip bg-[#FAFBFD] text-slate-900 selection:bg-brand-light selection:text-brand-dark">
      <AmbientBackdrop />
      <SiteHeader />
      <main className="relative z-10 w-full pt-[116px]">
        <PricingHero />
        <PricingPlans />
        <PricingComparison />
        <PricingClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
