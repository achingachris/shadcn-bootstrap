import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbAlertImports } from "@/components/ui/alert";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbProgress } from "@/components/ui/progress";

const usage = [
  { label: "Seats", used: 14, limit: 25, unit: "members" },
  { label: "Storage", used: 78, limit: 100, unit: "GB" },
  { label: "API calls", used: 920_000, limit: 1_000_000, unit: "this month" },
  { label: "Automations", used: 48, limit: 50, unit: "active" },
];

function percent(used: number, limit: number) {
  return Math.min(100, Math.round((used / limit) * 100));
}

function format(value: number) {
  return value >= 1000 ? value.toLocaleString("en-US") : String(value);
}

// &ngsp; keeps the space between the spans: Angular drops whitespace-only text between elements.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-usage-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAlertImports, SbButton, SbRow, SbCol, SbProgress],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 48rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Plan usage</h1>
        <p class="fg-3 mb-0">How Team plan limits are tracking this billing period.</p>
      </header>

      @if (nearLimit) {
        <sb-alert>
          <sb-alert-title>Approaching plan limits</sb-alert-title>
          <sb-alert-description>
            API calls and automations are over 90%. Upgrade to Business for higher ceilings, or prune unused seats.
          </sb-alert-description>
          <div class="mt-3">
            <button sbButton type="button" size="sm">Upgrade to Business</button>
          </div>
        </sb-alert>
      }

      <div sbRow class="g-3">
        @for (item of usage; track item.label) {
          <div sbCol [span]="12" [md]="6">
            <article class="border p-4 h-100 d-flex flex-column gap-3" style="border-radius: var(--radius)">
              <div class="d-flex align-items-baseline justify-content-between gap-2">
                <h2 class="h6 mb-0">{{ item.label }}</h2>
                <span class="fg-3 small font-monospace">{{ percent(item.used, item.limit) }}%</span>
              </div>
              <sb-progress
                [value]="percent(item.used, item.limit)"
                [attr.aria-label]="item.label + ' ' + percent(item.used, item.limit) + '% of limit'"
              />
              <p class="small mb-0">
                <span class="fw-medium font-monospace">{{ format(item.used) }} / {{ format(item.limit) }}</span>&ngsp;<span class="fg-3">{{ item.unit }}</span>
              </p>
            </article>
          </div>
        }
      </div>

      <div
        class="p-4 d-flex flex-wrap align-items-center justify-content-between gap-3"
        style="background: var(--foreground); color: var(--background); border-radius: var(--radius)"
      >
        <div>
          <p class="fw-medium mb-1" style="color: inherit">Need more room?</p>
          <p class="small mb-0" style="opacity: 0.8; color: inherit">
            Business unlocks unlimited seats, 1 TB storage, and 10M API calls.
          </p>
        </div>
        <button
          sbButton
          type="button"
          style="
            --bs-btn-color: var(--foreground);
            --bs-btn-bg: var(--background);
            --bs-btn-border-color: var(--background);
            --bs-btn-hover-color: var(--foreground);
            --bs-btn-hover-bg: var(--background);
            --bs-btn-hover-border-color: var(--background);
          "
        >
          Compare plans
        </button>
      </div>
    </main>
  `,
})
export class UsagePage {
  protected readonly usage = usage;
  protected readonly nearLimit = usage.some((item) => percent(item.used, item.limit) >= 90);
  protected readonly percent = percent;
  protected readonly format = format;
}
