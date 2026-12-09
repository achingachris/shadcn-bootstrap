import { Check, Minus } from "lucide-react";

const plans = ["Starter", "Team", "Company"];
const rows: [string, ...Array<string | boolean>][] = [
  ["Projects", "1", "Unlimited", "Unlimited"],
  ["Guests", false, true, true],
  ["SSO", false, true, true],
  ["Region choice", false, false, true],
  ["A security review", false, false, true],
  ["Invoicing", false, false, true],
];

function Cell({ value, emphasize }: { value: string | boolean; emphasize?: boolean }) {
  const mark = value === true ? <Check size={16} aria-label="Included" /> : value === false ? <Minus size={16} className="fg-3" aria-label="Not included" /> : value;
  return <span className={emphasize ? "fw-semibold" : undefined}>{mark}</span>;
}

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-4" style={{ letterSpacing: "-0.03em" }}>
        Where the plans differ
      </h2>
      <div className="table-responsive">
        <table className="table align-middle mb-0">
          <thead>
            <tr>
              <th scope="col">Feature</th>
              {plans.map((plan) => (
                <th key={plan} scope="col" className={plan === "Team" ? "bg-1" : undefined}>
                  {plan}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([feature, ...values]) => (
              <tr key={feature}>
                <th scope="row" className="fw-medium">
                  {feature}
                </th>
                {values.map((value, index) => (
                  <td key={plans[index]} className={plans[index] === "Team" ? "bg-1" : undefined}>
                    <Cell value={value} emphasize={plans[index] === "Team"} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
