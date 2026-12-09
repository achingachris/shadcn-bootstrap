"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

// A tile grid map of the United States: one square per state (and DC), placed so the shape
// reads as the country. Rows are strings of two-letter codes; "." is an empty cell.
const layout = [
  "AK . . . . . . . . . ME",
  ". . . . . WI . . . VT NH",
  "WA ID MT ND MN IL MI . NY MA .",
  "OR NV WY SD IA IN OH PA NJ CT RI",
  "CA UT CO NE MO KY WV VA MD DE .",
  ". AZ NM KS AR TN NC SC DC . .",
  ". . . OK LA MS AL GA . . .",
  "HI . . TX . . . . FL . .",
];

// Illustrative adoption rate, 22 to 91 percent, derived from the code so it is stable.
function rateFor(code: string) {
  return 22 + ((code.charCodeAt(0) * 31 + code.charCodeAt(1) * 17) % 70);
}

type Tile = { code: string; col: number; row: number; value: number };

const tiles: Tile[] = layout.flatMap((line, row) =>
  line.split(" ").flatMap((code, col) => (code === "." ? [] : [{ code, col: col + 1, row: row + 1, value: rateFor(code) }])),
);

const steps = [
  { from: 0, label: "Under 40%", fill: "color-mix(in oklab, var(--chart-1) 18%, var(--muted))" },
  { from: 40, label: "40 to 54%", fill: "color-mix(in oklab, var(--chart-1) 38%, var(--muted))" },
  { from: 55, label: "55 to 69%", fill: "color-mix(in oklab, var(--chart-1) 62%, var(--muted))" },
  { from: 70, label: "70 to 84%", fill: "color-mix(in oklab, var(--chart-1) 84%, var(--muted))" },
  { from: 85, label: "85% and over", fill: "var(--chart-1)" },
];

// The two darkest steps are saturated: near-black reads on the orange in light mode, white on
// the deep blue it becomes in dark mode. The lighter steps are tints, so the foreground reads.
function stepFor(value: number) {
  let index = 0;
  steps.forEach((step, i) => {
    if (value >= step.from) index = i;
  });
  return index;
}

function inkFor(index: number) {
  return index >= 3 ? "light-dark(oklch(0.145 0 0), oklch(1 0 0))" : "var(--foreground)";
}

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={9} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Adoption by state</CardTitle>
              <CardDescription>Percent of accounts active in the last 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={styles.map} role="group" aria-label="Tile map of adoption by state">
                {tiles.map((tile) => {
                  const index = stepFor(tile.value);
                  return (
                    <button
                      key={tile.code}
                      type="button"
                      className={styles.tile}
                      style={{ gridColumn: tile.col, gridRow: tile.row, background: steps[index].fill, color: inkFor(index) }}
                      aria-label={`${tile.code}: ${tile.value} percent`}
                      title={`${tile.code}: ${tile.value}%`}
                    >
                      {tile.code}
                    </button>
                  );
                })}
              </div>
              <ul className={styles.scale} aria-label="Color scale">
                {steps.map((step) => (
                  <li key={step.label}>
                    <span className={styles.swatch} style={{ background: step.fill }} />
                    {step.label}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
