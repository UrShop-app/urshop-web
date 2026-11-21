import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { adminSignUpUrlFor } from "@/config/site";
import { TRIAL_DAYS, plans, type Plan } from "@/data/plans";
import { cn } from "@/lib/utils";

const priceFormat = new Intl.NumberFormat("en-US");

function PlanCard({ plan }: { plan: Plan }) {
  const free = plan.monthlyPrice === 0;
  return (
    <li
      className={cn(
        "reveal liquid-glass relative flex flex-col rounded-3xl p-6 sm:p-7",
        plan.popular && "ring-2 ring-brand/70 lg:-translate-y-2",
      )}
    >
      {plan.popular ? (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-1 text-[11px] font-bold tracking-wider whitespace-nowrap text-white uppercase">
          Most popular
        </span>
      ) : null}
      <h3 className="text-lg font-extrabold text-slate-900">{plan.name}</h3>
      <p className="mt-1 text-sm text-slate-600">{plan.tagline}</p>
      <p className="mt-6 flex items-baseline gap-1.5 text-slate-900">
        <span className="font-stat text-3xl font-extrabold tracking-tight xl:text-4xl">
          {free ? "Free" : `৳${priceFormat.format(plan.monthlyPrice)}`}
        </span>
        <span className="text-sm font-medium whitespace-nowrap text-slate-500">
          {free ? `${TRIAL_DAYS} days` : "/ month"}
        </span>
      </p>
      <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-sm text-slate-700">
        {plan.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Icon name="check_circle" className="mt-px shrink-0 text-brand" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <Link
        href={adminSignUpUrlFor(plan.id)}
        className={cn(
          "mt-8 inline-flex items-center justify-center rounded-full border px-6 py-3 text-sm font-bold transition-all duration-300 active:scale-95",
          plan.popular
            ? "border-white/60 bg-brand text-white hover:bg-brand-dark"
            : "border-slate-200 bg-white/70 text-slate-800 hover:bg-white",
        )}
      >
        {free ? "Start free trial" : `Start with ${plan.name}`}
      </Link>
    </li>
  );
}

export function PricingPlans() {
  return (
    <section aria-label="Plans" className="relative px-6 pb-16 lg:px-12">
      <ul className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </ul>
    </section>
  );
}
