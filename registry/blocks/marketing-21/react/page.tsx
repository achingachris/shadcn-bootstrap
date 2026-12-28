import { Check, Minus } from "lucide-react";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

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
      <Table aria-label="Where the plans differ" className="align-middle mb-0">
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Feature</TableHead>
            {plans.map((plan) => (
              <TableHead key={plan} scope="col" className={plan === "Team" ? "bg-1" : undefined}>
                {plan}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([feature, ...values]) => (
            <TableRow key={feature}>
              <TableHead scope="row" className="fw-medium">
                {feature}
              </TableHead>
              {values.map((value, index) => (
                <TableCell key={plans[index]} className={plans[index] === "Team" ? "bg-1" : undefined}>
                  <Cell value={value} emphasize={plans[index] === "Team"} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
