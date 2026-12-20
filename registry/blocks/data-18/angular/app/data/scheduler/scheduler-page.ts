import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck, LucideClock } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbNativeSelectImports } from "@/components/ui/native-select";

const dates = ["Tue, May 5", "Wed, May 6", "Thu, May 7", "Fri, May 8"];
const slots = ["09:00", "09:30", "10:30", "11:00", "13:30", "14:00", "15:30", "16:00"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-scheduler-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideClock, SbButton, SbRow, SbCol, SbNativeSelectImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 58rem">
      <section class="border p-4 md:p-6" style="border-radius: var(--radius)">
        <div sbRow class="g-5">
          <div sbCol [md]="5" class="d-flex flex-column justify-content-between gap-4">
            <div>
              <p class="fg-3 small mb-1">30-minute walkthrough</p>
              <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Architecture review</h1>
              <p class="fg-3 small mb-0">
                Meet with a solutions engineer to review tokens, registry setup, and SSO requirements.
              </p>
            </div>
            <div class="d-flex flex-column gap-2">
              <label for="tz-select" class="fg-3 small d-inline-flex align-items-center gap-1">
                <svg lucideClock [size]="13" aria-hidden="true"></svg>
                Timezone
              </label>
              <select sbNativeSelect id="tz-select" (change)="onTz($event)">
                @for (option of timezones; track option) {
                  <option sbNativeSelectOption [value]="option" [selected]="tz() === option">{{ option }}</option>
                }
              </select>
            </div>
          </div>

          <div sbCol [md]="7" class="d-flex flex-column gap-4">
            <div>
              <p class="small fw-medium mb-2">1. Pick a day</p>
              <div class="d-flex flex-wrap gap-2">
                @for (d of dates; track d) {
                  <button sbButton type="button" size="sm" [variant]="date() === d ? 'default' : 'outline'" (click)="pickDate(d)">{{ d }}</button>
                }
              </div>
            </div>

            <div>
              <p class="small fw-medium mb-2">2. Pick a slot</p>
              <div class="d-grid gap-2" style="grid-template-columns: repeat(auto-fill, minmax(5.5rem, 1fr))">
                @for (s of slots; track s) {
                  <button
                    sbButton
                    type="button"
                    size="sm"
                    [variant]="slot() === s ? 'default' : 'outline'"
                    (click)="pickSlot(s)"
                    class="font-monospace"
                  >
                    {{ s }}
                  </button>
                }
              </div>
            </div>

            <div class="border-top pt-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
              <span class="small fg-3">{{ date() }} at <strong class="fg-body font-monospace">{{ slot() }}</strong> · {{ tz() }}</span>
              <button sbButton type="button" (click)="confirmed.set(true)">
                @if (confirmed()) {
                  <svg lucideCheck [size]="14" aria-hidden="true"></svg>
                }
                {{ confirmed() ? "Booking confirmed" : "Confirm slot" }}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  `,
})
export class SchedulerPage {
  protected readonly dates = dates;
  protected readonly slots = slots;
  protected readonly timezones = ["UTC+00:00 (London)", "UTC-05:00 (New York)", "UTC+03:00 (Nairobi)"];

  protected readonly date = signal(dates[1]);
  protected readonly slot = signal("10:30");
  protected readonly tz = signal("UTC+00:00 (London)");
  protected readonly confirmed = signal(false);

  protected onTz(event: Event) {
    this.tz.set((event.target as HTMLSelectElement).value);
  }

  protected pickDate(d: string) {
    this.date.set(d);
    this.confirmed.set(false);
  }

  protected pickSlot(s: string) {
    this.slot.set(s);
    this.confirmed.set(false);
  }
}
