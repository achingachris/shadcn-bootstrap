import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbDatePickerImports } from "@/components/ui/date-picker";
import { SbFieldImports } from "@/components/ui/field";

function iso(date: Date) {
  return date.toISOString().slice(0, 10);
}

function addDays(days: number) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return iso(date);
}

const presets = [
  { id: "today", label: "Today", value: () => addDays(0) },
  { id: "tomorrow", label: "Tomorrow", value: () => addDays(1) },
  { id: "next-week", label: "In a week", value: () => addDays(7) },
  { id: "next-month", label: "In 30 days", value: () => addDays(30) },
];

// The @for over [selected()] re-creates the input when the date changes, as React's key does,
// so Bootstrap's datepicker starts again from the new date.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-date-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbDatePickerImports, SbFieldImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Pick a date</h1>
        <p class="fg-3 mb-0">Presets fill the field; open the picker for any day.</p>
      </header>

      <div class="d-flex flex-wrap gap-2">
        @for (preset of presets; track preset.id) {
          <button
            sbButton
            type="button"
            size="sm"
            [variant]="activePreset() === preset.id ? 'default' : 'outline'"
            (click)="pick(preset)"
          >
            {{ preset.label }}
          </button>
        }
      </div>

      <sb-field>
        <label sbFieldLabel for="due-date">Due date</label>
        @for (date of [selected()]; track date) {
          <input sbDatePicker id="due-date" [value]="date" [defaultSelected]="[date]" (input)="onInput($event)" />
        }
      </sb-field>

      <p class="small fg-3 mb-0" role="status">
        Selected: <span class="fw-medium">{{ selected() }}</span>
      </p>
    </main>
  `,
})
export class DatePage {
  protected readonly presets = presets;
  protected readonly selected = signal(addDays(0));
  protected readonly activePreset = signal("today");

  protected pick(preset: (typeof presets)[number]) {
    this.selected.set(preset.value());
    this.activePreset.set(preset.id);
  }

  // Typing in the field, as React's onChange on the input.
  protected onInput(event: Event) {
    this.selected.set((event.target as HTMLInputElement).value);
    this.activePreset.set("");
  }
}
