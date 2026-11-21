import { CtaPanel, CtaSecondaryLink } from "@/components/ui/cta-panel";
import { MetallicButton } from "@/components/ui/metallic-button";
import { siteConfig } from "@/config/site";
import { TRIAL_DAYS } from "@/data/plans";

export function PricingClosingCta() {
  return (
    <section
      aria-labelledby="pricing-cta-heading"
      className="relative overflow-clip px-6 pt-4 pb-24 lg:px-12"
    >
      <CtaPanel>
        <h2
          id="pricing-cta-heading"
          className="mb-10 text-3xl leading-tight font-extrabold tracking-tight text-balance text-slate-900 sm:text-5xl"
        >
          Start your {TRIAL_DAYS}-day trial
        </h2>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <MetallicButton label="Start Free Trial" href={siteConfig.adminSignUpUrl} />
          <CtaSecondaryLink href="/contact">Talk to us</CtaSecondaryLink>
        </div>
      </CtaPanel>
    </section>
  );
}
