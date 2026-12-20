import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbSwitch } from "@/components/ui/switch";

const hours = Array.from({ length: 18 }, (_, index) => 8 + Math.floor(index / 2));
const minutes = Array.from({ length: 18 }, (_, index) => (index % 2 === 0 ? 0 : 30));

function format(hour: number, minute: number, twelve: boolean) {
  if (!twelve) return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  const suffix = hour >= 12 ? "PM" : "AM";
  const h = hour % 12 || 12;
  return `${h}:${String(minute).padStart(2, "0")} ${suffix}`;
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-time-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports, SbSwitch],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Meeting time</h1>
          <p class="fg-3 mb-0">Pick a half-hour slot.</p>
        </div>
        <sb-field orientation="horizontal" class="align-items-center gap-2 mb-0">
          <label sbFieldLabel for="hour-format" class="mb-0 small">24h</label>
          <sb-switch inputId="hour-format" [checked]="!twelve()" (checkedChange)="twelve.set(!$event)" />
        </sb-field>
      </header>

      <div
        class="d-grid gap-2"
        style="grid-template-columns: repeat(3, minmax(0, 1fr))"
        role="listbox"
        aria-label="Available times"
      >
        @for (slot of slots(); track slot.value) {
          <button
            sbButton
            type="button"
            size="sm"
            [variant]="selected() === slot.value ? 'default' : 'outline'"
            role="option"
            [attr.aria-selected]="selected() === slot.value"
            (click)="selected.set(slot.value)"
          >
            {{ slot.label }}
          </button>
        }
      </div>

      <p class="small mb-0" role="status">
        Selected: <span class="fw-medium">{{ selectedLabel() }}</span>
      </p>
    </main>
  `,
})
export class TimePage {
  protected readonly twelve = signal(true);
  protected readonly selected = signal("10:00");

  protected readonly slots = computed(() =>
    hours.map((hour, index) => {
      const minute = minutes[index];
      const value = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      return { value, label: format(hour, minute, this.twelve()) };
    }),
  );
  protected readonly selectedLabel = computed(() => this.slots().find((s) => s.value === this.selected())?.label);
}
