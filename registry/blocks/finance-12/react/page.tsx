import { Check, Lock } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import styles from "./page.module.css";

const preview = [
  "Q1 revenue rose 18% against plan, led by enterprise seats.",
  "Churn stayed under 1.2% after the pricing change in February.",
  "Cash runway extends to 19 months at the current burn.",
];

const perks = ["Full report PDF", "Exportable tables", "Team seats included"];

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "42rem" }}>
      <header className="mb-4">
        <p className="fg-3 small mb-1">Insights</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Quarterly finance brief
        </h1>
      </header>

      <div className="position-relative">
        <article className={`d-flex flex-column gap-3 ${styles.locked}`} aria-hidden="true">
          {preview.map((paragraph) => (
            <p key={paragraph} className="mb-0" style={{ lineHeight: 1.65 }}>
              {paragraph}
            </p>
          ))}
          <p className="mb-0" style={{ lineHeight: 1.65 }}>
            Operating expenses tracked 4 points below forecast after the office consolidation closed.
          </p>
          <p className="mb-0" style={{ lineHeight: 1.65 }}>
            Pipeline coverage for next quarter sits at 3.1x, with three enterprise renewals still open.
          </p>
        </article>

        <div
          className={`position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3 ${styles.scrim}`}
        >
          <Card className="w-100" style={{ maxWidth: "22rem" }}>
            <CardHeader>
              <CardTitle className="d-flex align-items-center gap-2">
                <Lock size={16} aria-hidden="true" />
                Pro content
              </CardTitle>
              <CardDescription>Unlock the full brief and archive for your workspace.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                {perks.map((perk) => (
                  <li key={perk} className="d-flex align-items-center gap-2">
                    <Check size={14} aria-hidden="true" />
                    <span className="small">{perk}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="d-flex flex-column gap-2 align-items-stretch">
              <Button type="button">Upgrade to Pro · $29/mo</Button>
              <Button type="button" variant="ghost" size="sm">
                Compare plans
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </main>
  );
}
