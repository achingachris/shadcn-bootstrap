import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const budgets = [
  { name: "Travel", spent: 860, limit: 1200 },
  { name: "Software", spent: 410, limit: 500 },
  { name: "Meals", spent: 290, limit: 400 },
  { name: "Office", spent: 95, limit: 250 },
  { name: "Marketing", spent: 1480, limit: 1500 },
];

export default function Page() {
  const spent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const limit = budgets.reduce((sum, b) => sum + b.limit, 0);
  const remaining = limit - spent;

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "40rem" }}>
      <header>
        <p className="fg-3 small mb-1">March budget</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Overview
        </h1>
      </header>

      <section
        className="border-top border-bottom py-4 d-grid grid-cols-2 gap-4"
        aria-label="Budget summary"
      >
        <div>
          <p className="fg-3 small mb-1">Spent</p>
          <p className="h3 mb-0" style={{ letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>
            {spent.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
          </p>
        </div>
        <div>
          <p className="fg-3 small mb-1">Remaining</p>
          <p
            className={`h3 mb-0 ${remaining < 200 ? "fg-warning" : ""}`}
            style={{ letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}
          >
            {remaining.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
          </p>
        </div>
      </section>

      <ul className="list-unstyled mb-0 d-flex flex-column gap-4">
        {budgets.map((budget, index) => {
          const pct = Math.min(100, Math.round((budget.spent / budget.limit) * 100));
          const left = budget.limit - budget.spent;
          const over = left < 0;
          return (
            <li key={budget.name}>
              {index > 0 ? <Separator className="mb-4" /> : null}
              <div className="d-flex align-items-center justify-content-between gap-3 mb-2">
                <div className="d-flex align-items-center gap-2">
                  <h2 className="h6 mb-0">{budget.name}</h2>
                  {pct >= 90 ? (
                    <Badge variant={over ? "destructive" : "outline"}>{over ? "Over" : "Near limit"}</Badge>
                  ) : null}
                </div>
                <p className="mb-0 small" style={{ fontVariantNumeric: "tabular-nums" }}>
                  <span className="fw-medium">
                    {budget.spent.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
                  </span>
                  <span className="fg-3">
                    {" "}
                    / {budget.limit.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
                  </span>
                </p>
              </div>
              <Progress value={pct} aria-label={`${budget.name} ${pct}% used`} />
              <p className={`small mb-0 mt-2 ${over ? "fg-danger" : "fg-3"}`}>
                {over
                  ? `${Math.abs(left).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })} over limit`
                  : `${left.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })} remaining`}
              </p>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
