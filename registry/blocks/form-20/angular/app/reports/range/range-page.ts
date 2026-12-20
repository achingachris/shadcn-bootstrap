import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbDatePickerImports } from "@/components/ui/date-picker";
import { SbFieldImports } from "@/components/ui/field";

type Range = { id: string; label: string; from: string; to: string };

function iso(date: Date) {
  return date.toISOString().slice(0, 10);
}

function startOfWeek(date: Date) {
  const next = new Date(date);
  const day = next.getDay();
  next.setDate(next.getDate() - day);
  next.setHours(12, 0, 0, 0);
  return next;
}

function ranges(): Range[] {
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const weekStart = startOfWeek(today);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1, 12);
  const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0, 12);
  const last7 = new Date(today);
  last7.setDate(today.getDate() - 6);
  return [
    { id: "7d", label: "Last 7 days", from: iso(last7), to: iso(today) },
    { id: "week", label: "This week", from: iso(weekStart), to: iso(weekEnd) },
    { id: "month", label: "This month", from: iso(monthStart), to: iso(monthEnd) },
  ];
}

// The @for over [range()] re-creates the trigger when the range changes, as React's key does,
// so Bootstrap's datepicker starts again from the new dates.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-range-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbDatePickerImports, SbFieldImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Report range</h1>
        <p class="fg-3 mb-0">Two months in the popup, plus quick ranges.</p>
      </header>

      <div class="d-flex flex-wrap gap-2">
        @for (item of quick; track item.id) {
          <button
            sbButton
            type="button"
            size="sm"
            [variant]="active() === item.id ? 'default' : 'outline'"
            (click)="choose(item)"
          >
            {{ item.label }}
          </button>
        }
      </div>

      <sb-field>
        <label sbFieldLabel id="range-label">Date range</label>
        <!-- Labeled by the label and its own text, so it reads "Date range" and then the dates. -->
        @for (current of [range()]; track current.from + '-' + current.to) {
          <button
            sbDatePickerTrigger
            id="range-trigger"
            aria-labelledby="range-label range-trigger"
            mode="range"
            [numberOfMonths]="2"
            [defaultSelected]="[current.from, current.to]"
            placeholder="Pick a range"
            class="w-100 justify-content-start"
            (change.bs.datepicker)="onChange($event)"
          ></button>
        }
      </sb-field>

      <p class="small fg-3 mb-0" role="status">{{ range().from }} to {{ range().to }}</p>
    </main>
  `,
})
export class RangePage {
  protected readonly quick = ranges();
  protected readonly range = signal<Range>(this.quick[0]);
  protected readonly active = signal(this.quick[0].id);

  protected choose(item: Range) {
    this.range.set(item);
    this.active.set(item.id);
  }

  // A range picked in the popup becomes a custom range.
  protected onChange(event: Event) {
    const dates = (event as Event & { dates?: string[] }).dates;
    if (dates && dates.length >= 2) {
      this.range.set({ id: "custom", label: "Custom", from: dates[0], to: dates[dates.length - 1] });
      this.active.set("custom");
    }
  }
}
