import { Icon } from "@/components/ui/icon";
import { comparison, plans, type ComparisonValue } from "@/data/plans";

function Cell({ value }: { value: ComparisonValue }) {
  if (value === true) {
    return (
      <>
        <Icon name="check_circle" className="mx-auto text-brand" />
        <span className="sr-only">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <span aria-hidden className="text-slate-300">
          &mdash;
        </span>
        <span className="sr-only">Not included</span>
      </>
    );
  }
  return <span className="font-semibold text-slate-800">{value}</span>;
}

export function PricingComparison() {
  return (
    <section aria-labelledby="pricing-compare-heading" className="relative px-6 pb-20 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <h2
          id="pricing-compare-heading"
          className="mb-8 text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
        >
          Compare plans
        </h2>
        <div className="reveal liquid-glass overflow-x-auto rounded-3xl">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200/70">
                <th scope="col" className="p-4 text-left font-medium text-slate-500">
                  <span className="sr-only">Feature</span>
                </th>
                {plans.map((plan) => (
                  <th
                    key={plan.id}
                    scope="col"
                    className="p-4 text-center text-base font-extrabold text-slate-900"
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            {comparison.map((group) => (
              <tbody key={group.title}>
                <tr>
                  <th
                    colSpan={plans.length + 1}
                    scope="rowgroup"
                    className="bg-white/40 px-4 py-2 text-left text-xs font-bold tracking-[0.14em] text-slate-500 uppercase"
                  >
                    {group.title}
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.label} className="border-b border-slate-200/50 last:border-0">
                    <th scope="row" className="p-4 text-left font-medium text-slate-700">
                      {row.label}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={plans[index]?.id ?? index} className="p-4 text-center">
                        <Cell value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
