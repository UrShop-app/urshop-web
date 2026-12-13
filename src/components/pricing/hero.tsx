import { TRIAL_DAYS } from "@/data/plans";

export function PricingHero() {
  return (
    <section
      aria-labelledby="pricing-hero-heading"
      className="relative px-6 pt-14 pb-10 sm:pt-16 sm:pb-14 lg:px-12"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <span className="liquid-pill mb-8 inline-flex items-center justify-center rounded-full px-5 py-1.5 text-[12px] font-bold tracking-[0.18em] text-slate-600 uppercase select-none">
          Pricing
        </span>
        <h1
          id="pricing-hero-heading"
          className="mb-6 text-4xl leading-[1.15] font-extrabold tracking-tight text-balance text-slate-900 sm:text-5xl lg:text-6xl"
        >
          Simple plans. <span className="cyan-underline px-1">{TRIAL_DAYS} days free.</span>
        </h1>
        <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Every plan starts with a {TRIAL_DAYS}-day trial. No payment today. AI credits start with
          your first payment.
        </p>
      </div>
    </section>
  );
}
