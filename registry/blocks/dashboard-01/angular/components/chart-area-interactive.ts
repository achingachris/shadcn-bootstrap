import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from "@angular/core";
import { AreaChart, type AreaChartSeries } from "@/components/area-chart";
import { SbCardImports } from "@/components/ui/card";
import { SbSelectImports } from "@/components/ui/select";
import { SbToggleGroupImports } from "@/components/ui/toggle-group";

// An interactive area chart.
const chartData = [
  { date: "2024-04-01", desktop: 222, mobile: 150 },
  { date: "2024-04-02", desktop: 97, mobile: 180 },
  { date: "2024-04-03", desktop: 167, mobile: 120 },
  { date: "2024-04-04", desktop: 242, mobile: 260 },
  { date: "2024-04-05", desktop: 373, mobile: 290 },
  { date: "2024-04-06", desktop: 301, mobile: 340 },
  { date: "2024-04-07", desktop: 245, mobile: 180 },
  { date: "2024-04-08", desktop: 409, mobile: 320 },
  { date: "2024-04-09", desktop: 59, mobile: 110 },
  { date: "2024-04-10", desktop: 261, mobile: 190 },
  { date: "2024-04-11", desktop: 327, mobile: 350 },
  { date: "2024-04-12", desktop: 292, mobile: 210 },
  { date: "2024-04-13", desktop: 342, mobile: 380 },
  { date: "2024-04-14", desktop: 137, mobile: 220 },
  { date: "2024-04-15", desktop: 120, mobile: 170 },
  { date: "2024-04-16", desktop: 138, mobile: 190 },
  { date: "2024-04-17", desktop: 446, mobile: 360 },
  { date: "2024-04-18", desktop: 364, mobile: 410 },
  { date: "2024-04-19", desktop: 243, mobile: 180 },
  { date: "2024-04-20", desktop: 89, mobile: 150 },
  { date: "2024-04-21", desktop: 137, mobile: 200 },
  { date: "2024-04-22", desktop: 224, mobile: 170 },
  { date: "2024-04-23", desktop: 138, mobile: 230 },
  { date: "2024-04-24", desktop: 387, mobile: 290 },
  { date: "2024-04-25", desktop: 215, mobile: 250 },
  { date: "2024-04-26", desktop: 75, mobile: 130 },
  { date: "2024-04-27", desktop: 383, mobile: 420 },
  { date: "2024-04-28", desktop: 122, mobile: 180 },
  { date: "2024-04-29", desktop: 315, mobile: 240 },
  { date: "2024-04-30", desktop: 454, mobile: 380 },
  { date: "2024-05-01", desktop: 165, mobile: 220 },
  { date: "2024-05-02", desktop: 293, mobile: 310 },
  { date: "2024-05-03", desktop: 247, mobile: 190 },
  { date: "2024-05-04", desktop: 385, mobile: 420 },
  { date: "2024-05-05", desktop: 481, mobile: 390 },
  { date: "2024-05-06", desktop: 498, mobile: 520 },
  { date: "2024-05-07", desktop: 388, mobile: 300 },
  { date: "2024-05-08", desktop: 149, mobile: 210 },
  { date: "2024-05-09", desktop: 227, mobile: 180 },
  { date: "2024-05-10", desktop: 293, mobile: 330 },
  { date: "2024-05-11", desktop: 335, mobile: 270 },
  { date: "2024-05-12", desktop: 197, mobile: 240 },
  { date: "2024-05-13", desktop: 197, mobile: 160 },
  { date: "2024-05-14", desktop: 448, mobile: 490 },
  { date: "2024-05-15", desktop: 473, mobile: 380 },
  { date: "2024-05-16", desktop: 338, mobile: 400 },
  { date: "2024-05-17", desktop: 499, mobile: 420 },
  { date: "2024-05-18", desktop: 315, mobile: 350 },
  { date: "2024-05-19", desktop: 235, mobile: 180 },
  { date: "2024-05-20", desktop: 177, mobile: 230 },
  { date: "2024-05-21", desktop: 82, mobile: 140 },
  { date: "2024-05-22", desktop: 81, mobile: 120 },
  { date: "2024-05-23", desktop: 252, mobile: 290 },
  { date: "2024-05-24", desktop: 294, mobile: 220 },
  { date: "2024-05-25", desktop: 201, mobile: 250 },
  { date: "2024-05-26", desktop: 213, mobile: 170 },
  { date: "2024-05-27", desktop: 420, mobile: 460 },
  { date: "2024-05-28", desktop: 233, mobile: 190 },
  { date: "2024-05-29", desktop: 78, mobile: 130 },
  { date: "2024-05-30", desktop: 340, mobile: 280 },
  { date: "2024-05-31", desktop: 178, mobile: 230 },
  { date: "2024-06-01", desktop: 178, mobile: 200 },
  { date: "2024-06-02", desktop: 470, mobile: 410 },
  { date: "2024-06-03", desktop: 103, mobile: 160 },
  { date: "2024-06-04", desktop: 439, mobile: 380 },
  { date: "2024-06-05", desktop: 88, mobile: 140 },
  { date: "2024-06-06", desktop: 294, mobile: 250 },
  { date: "2024-06-07", desktop: 323, mobile: 370 },
  { date: "2024-06-08", desktop: 385, mobile: 320 },
  { date: "2024-06-09", desktop: 438, mobile: 480 },
  { date: "2024-06-10", desktop: 155, mobile: 200 },
  { date: "2024-06-11", desktop: 92, mobile: 150 },
  { date: "2024-06-12", desktop: 492, mobile: 420 },
  { date: "2024-06-13", desktop: 81, mobile: 130 },
  { date: "2024-06-14", desktop: 426, mobile: 380 },
  { date: "2024-06-15", desktop: 307, mobile: 350 },
  { date: "2024-06-16", desktop: 371, mobile: 310 },
  { date: "2024-06-17", desktop: 475, mobile: 520 },
  { date: "2024-06-18", desktop: 107, mobile: 170 },
  { date: "2024-06-19", desktop: 341, mobile: 290 },
  { date: "2024-06-20", desktop: 408, mobile: 450 },
  { date: "2024-06-21", desktop: 169, mobile: 210 },
  { date: "2024-06-22", desktop: 317, mobile: 270 },
  { date: "2024-06-23", desktop: 480, mobile: 530 },
  { date: "2024-06-24", desktop: 132, mobile: 180 },
  { date: "2024-06-25", desktop: 141, mobile: 190 },
  { date: "2024-06-26", desktop: 434, mobile: 380 },
  { date: "2024-06-27", desktop: 448, mobile: 490 },
  { date: "2024-06-28", desktop: 149, mobile: 200 },
  { date: "2024-06-29", desktop: 103, mobile: 160 },
  { date: "2024-06-30", desktop: 446, mobile: 400 },
];

// Bottom of the stack first, as Recharts stacks the <Area>s.
const series: AreaChartSeries[] = [
  { key: "mobile", label: "Mobile", color: "var(--primary)" },
  { key: "desktop", label: "Desktop", color: "var(--primary)" },
];

const ranges = {
  "90d": { days: 90, label: "Last 3 months", tickEvery: 8 },
  "30d": { days: 30, label: "Last 30 days", tickEvery: 4 },
  "7d": { days: 7, label: "Last 7 days", tickEvery: 1 },
};

type Range = keyof typeof ranges;

// The dates are UTC days: format them in UTC so server and browser print the same label.
const shortDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

let nextId = 0;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chart-area-interactive",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AreaChart, SbCardImports, SbSelectImports, SbToggleGroupImports],
  host: { class: "d-contents" },
  template: `
    <sb-card class="card">
      <sb-card-header>
        <sb-card-title>Total Visitors</sb-card-title>
        <sb-card-description>
          <span class="long">Total for the last 3 months</span>
          <span class="short">Last 3 months</span>
        </sb-card-description>
        <sb-card-action>
          <sb-toggle-group type="single" variant="outline" [spacing]="0" class="toggle">
            <label sbToggleGroupItem>
              <input type="radio" [name]="name" value="90d" [checked]="timeRange() === '90d'" (change)="timeRange.set('90d')" />Last 3 months
            </label>
            <label sbToggleGroupItem>
              <input type="radio" [name]="name" value="30d" [checked]="timeRange() === '30d'" (change)="timeRange.set('30d')" />Last 30 days
            </label>
            <label sbToggleGroupItem>
              <input type="radio" [name]="name" value="7d" [checked]="timeRange() === '7d'" (change)="timeRange.set('7d')" />Last 7 days
            </label>
          </sb-toggle-group>
          <sb-select [value]="timeRange()" (valueChange)="setTimeRange($event)" class="select">
            <button sbSelectTrigger size="sm" aria-label="Select a value" style="width: 10rem">
              <span sbSelectValue placeholder="Last 3 months"></span>
            </button>
            <div sbSelectContent class="rounded-7">
              @for (item of rangeList; track item.value) {
                <button sbSelectItem [value]="item.value" class="rounded-6">{{ item.label }}</button>
              }
            </div>
          </sb-select>
        </sb-card-action>
      </sb-card-header>
      <sb-card-content class="px-3 pt-5 sm:px-7 sm:pt-7">
        <app-area-chart
          [data]="points()"
          [series]="series"
          [max]="max()"
          gradient
          [label]="'Desktop and mobile visitors per day, ' + range().label.toLowerCase()"
          style="--sb-chart-aspect-ratio: auto; --sb-chart-min-height: 15.625rem"
        />
      </sb-card-content>
    </sb-card>
  `,
  styles: `
    /* shadcn's @container/card queries: the toggle group from 767px of card width (a select below),
       and the longer description from 540px. Bootstrap has no container query utilities. */
    @layer custom {
      .card {
        container-type: inline-size;
      }

      .card .long,
      .card .toggle {
        display: none;
      }

      /* shadcn's px-4 on each item. */
      .card .toggle > * {
        padding-inline: 1rem;
      }

      @container (width >= 540px) {
        .card .long {
          display: block;
        }

        .card .short {
          display: none;
        }
      }

      @container (width >= 767px) {
        .card .toggle {
          display: flex;
        }

        .card .select {
          display: none;
        }
      }
    }
  `,
})
export class ChartAreaInteractive {
  protected readonly series = series;
  protected readonly rangeList = Object.entries(ranges).map(([value, { label }]) => ({ value, label }));
  /** The radios' shared name. */
  protected readonly name = `chart-area-interactive-${nextId++}`;
  protected readonly timeRange = signal("90d");
  /** True below 768px, like shadcn's useIsMobile(). False until rendered in the browser. */
  protected readonly isMobile = signal(false);

  protected readonly range = computed(() => ranges[this.timeRange() as Range] ?? ranges["90d"]);
  protected readonly filteredData = computed(() =>
    chartData.filter((item) => {
      const date = new Date(item.date);
      const startDate = new Date("2024-06-30");
      startDate.setUTCDate(startDate.getUTCDate() - this.range().days);
      return date >= startDate;
    }),
  );
  protected readonly points = computed(() =>
    this.filteredData().map((item, i) => ({
      label: shortDate(item.date),
      // Recharts drops ticks that would collide (minTickGap); here every nth day gets one.
      tick: i % this.range().tickEvery === 0 ? shortDate(item.date) : undefined,
      values: { desktop: item.desktop, mobile: item.mobile },
    })),
  );
  // Recharts rounds the top of the scale up from the tallest stack.
  protected readonly max = computed(
    () => Math.ceil((Math.max(...this.filteredData().map((d) => d.desktop + d.mobile)) * 1.05) / 100) * 100,
  );

  constructor() {
    let query: MediaQueryList | undefined;
    const update = () => {
      this.isMobile.set(query?.matches ?? false);
      // React's effect on isMobile: phones start on the last 7 days.
      if (this.isMobile()) this.timeRange.set("7d");
    };
    afterNextRender(() => {
      query = window.matchMedia("(width < 768px)");
      update();
      query.addEventListener("change", update);
    });
    inject(DestroyRef).onDestroy(() => query?.removeEventListener("change", update));
  }

  protected setTimeRange(value: string | undefined) {
    if (value !== undefined) this.timeRange.set(value);
  }
}
