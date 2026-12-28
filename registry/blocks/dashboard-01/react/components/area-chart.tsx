import * as React from "react";

import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { cn } from "@/lib/utils";

// shadcn draws the dashboard's charts with Recharts' <AreaChart>. Here the chart CSS draws a
// stacked, smooth area chart from custom properties: each series is a row of .chart-segment
// elements (one between each pair of neighboring points), and each point is a .chart-point that
// holds its dots, x-axis tick and tooltip. No chart library and no JavaScript for the drawing.

export type AreaChartSeries = {
  key: string;
  label: string;
  color: string;
  /** Opacity of the area under the line (the chart's default is 0.4). */
  fillOpacity?: number;
};

export type AreaChartPoint = {
  /** The tooltip's heading. */
  label: string;
  /** The x-axis label under this point, if it gets one. */
  tick?: string;
  values: Record<string, number>;
};

type AreaChartProps = React.ComponentProps<"div"> & {
  data: AreaChartPoint[];
  /** From the bottom of the stack up. */
  series: AreaChartSeries[];
  /** The value at the top of the chart. */
  max: number;
  /** Fade each area toward the bottom (Recharts' linearGradient fill). */
  gradient?: boolean;
  /** Describes the chart for assistive tech. */
  label: string;
};

const vars = (values: Record<string, number | string | undefined>) => values as React.CSSProperties;

export function AreaChart({ data, series, max, gradient = false, label, className, ...props }: AreaChartProps) {
  // Where each series' line sits at each point: its value plus those of the series below it.
  const tops = data.map((point) => {
    let total = 0;
    return series.map((s) => (total += point.values[s.key] ?? 0));
  });
  const at = (i: number, s: number) => (s < 0 ? undefined : tops[i]?.[s]);

  return (
    <ChartContainer className={className} {...props}>
      <div className="chart-plot" role="group" aria-label={label}>
        <div className={cn("chart-area chart-smooth", gradient && "chart-gradient")} style={vars({ "--sb-chart-max": max })}>
          <div className="chart-grid" />
          {series.map((s, si) => (
            <div key={s.key} className="chart-series" style={vars({ "--sb-chart-series-color": s.color, "--sb-chart-fill-opacity": s.fillOpacity })}>
              {data.slice(1).map((_, i) => (
                <span
                  key={i}
                  className="chart-segment"
                  style={vars({
                    "--sb-chart-prev": at(i - 1, si),
                    "--sb-chart-from": at(i, si),
                    "--sb-chart-to": at(i + 1, si),
                    "--sb-chart-next": at(i + 2, si),
                    // A series above the first starts where the one below it ends.
                    "--sb-chart-base-prev": si > 0 ? at(i - 1, si - 1) : undefined,
                    "--sb-chart-base-from": at(i, si - 1),
                    "--sb-chart-base-to": at(i + 1, si - 1),
                    "--sb-chart-base-next": si > 0 ? at(i + 2, si - 1) : undefined,
                  })}
                />
              ))}
            </div>
          ))}
          <div className="chart-points" role="list">
            {data.map((point, i) => (
              <div key={point.label} className="chart-point" role="listitem">
                {series.map((s, si) => (
                  <span key={s.key} className="chart-dot" style={vars({ "--sb-chart-value": tops[i][si], "--sb-chart-series-color": s.color })} />
                ))}
                {point.tick && (
                  <span className="chart-tick" aria-hidden="true">
                    {point.tick}
                  </span>
                )}
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div className="chart-tooltip-label">{point.label}</div>
                    {series.map((s) => (
                      <div key={s.key} className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={vars({ "--sb-chart-indicator": s.color })} />
                        <span className="chart-tooltip-name">{s.label}</span>
                        <span className="chart-tooltip-value">{(point.values[s.key] ?? 0).toLocaleString("en-US")}</span>
                      </div>
                    ))}
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ChartContainer>
  );
}
