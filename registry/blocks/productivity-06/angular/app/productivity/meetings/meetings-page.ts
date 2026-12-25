import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCalendarPlus, LucideCheck } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";

const attendees = [
  { id: "a1", name: "Amara Osei", initials: "AO", busy: ["10:00", "14:00"] },
  { id: "a2", name: "Noah Kim", initials: "NK", busy: ["11:00", "15:00"] },
  { id: "a3", name: "Priya Nair", initials: "PN", busy: ["09:00", "13:00"] },
];

const slots = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-meetings-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCalendarPlus, LucideCheck, SbAvatarImports, SbBadge, SbButton, SbFieldImports, SbRow, SbCol, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 64rem">
      <header>
        <p class="fg-3 small mb-1">Calendar</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Find a time</h1>
      </header>

      <div sbRow class="g-4">
        <div sbCol [lg]="4" class="d-flex flex-column gap-4">
          <sb-field>
            <label sbFieldLabel for="meeting-title">Meeting title</label>
            <input #titleField sbInput id="meeting-title" [value]="title()" (input)="title.set(titleField.value)" />
          </sb-field>
          <sb-field>
            <label sbFieldLabel for="meeting-duration">Duration (minutes)</label>
            <select #durationField id="meeting-duration" class="form-control" [value]="duration()" (change)="duration.set(durationField.value)">
              <option value="15">15</option>
              <option value="30">30</option>
              <option value="45">45</option>
              <option value="60">60</option>
            </select>
          </sb-field>
          <div class="d-flex flex-column gap-2">
            <p class="small fw-medium mb-0">Attendees</p>
            <ul class="list-unstyled mb-0 d-flex flex-column gap-2">
              @for (person of attendees; track person.id) {
                <li class="d-flex align-items-center gap-2">
                  <sb-avatar size="sm">
                    <sb-avatar-fallback>{{ person.initials }}</sb-avatar-fallback>
                  </sb-avatar>
                  <span class="small">{{ person.name }}</span>
                </li>
              }
            </ul>
          </div>
          @if (best.length > 0) {
            <p class="fg-3 small mb-0">{{ best.length }} open slot{{ best.length === 1 ? "" : "s" }} for everyone.</p>
          }
        </div>

        <div sbCol [lg]="8">
          <div class="border" style="border-radius: var(--radius)">
            <div class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between">
              <h2 class="h6 mb-0">Thursday, Mar 12</h2>
              <span sbBadge variant="outline">{{ duration() }} min</span>
            </div>
            <ul class="list-unstyled mb-0">
              @for (item of availability; track item.slot; let idx = $index) {
                <li [class]="idx > 0 ? 'border-top' : ''">
                  <button
                    type="button"
                    class="w-100 text-start border-0 p-3 d-flex align-items-center justify-content-between gap-3"
                    [class.bg-1]="selected() === item.slot"
                    [class.bg-transparent]="selected() !== item.slot"
                    [disabled]="item.freeCount !== attendees.length || booked()"
                    [style.cursor]="item.freeCount === attendees.length && !booked() ? 'pointer' : 'not-allowed'"
                    [style.opacity]="item.freeCount === attendees.length ? 1 : 0.45"
                    (click)="select(item.slot)"
                  >
                    <span class="font-monospace small fw-medium">{{ item.slot }}</span>
                    <span class="fg-3 small">
                      {{ item.freeCount === attendees.length ? "Everyone free" : item.freeCount + "/" + attendees.length + " free" }}
                    </span>
                    @if (selected() === item.slot) {
                      <svg lucideCheck [size]="16" aria-hidden="true"></svg>
                    }
                  </button>
                </li>
              }
            </ul>
          </div>

          <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mt-3">
            <p class="fg-3 small mb-0">
              {{ selected() ? "Selected " + selected() + " for " + (title() || "untitled meeting") : "Pick an open slot to continue." }}
            </p>
            <button sbButton type="button" size="sm" [disabled]="!selected() || booked()" (click)="booked.set(true)">
              <svg lucideCalendarPlus [size]="14" aria-hidden="true"></svg>
              {{ booked() ? "Scheduled" : "Schedule meeting" }}
            </button>
          </div>
        </div>
      </div>
    </main>
  `,
})
export class MeetingsPage {
  protected readonly attendees = attendees;
  protected readonly title = signal("Blocks design review");
  protected readonly duration = signal("30");
  protected readonly selected = signal<string | null>(null);
  protected readonly booked = signal(false);

  protected readonly availability = slots.map((slot) => {
    const free = attendees.filter((person) => !person.busy.includes(slot));
    return { slot, freeCount: free.length, free };
  });

  protected readonly best = this.availability.filter((item) => item.freeCount === attendees.length);

  protected select(slot: string) {
    this.selected.set(slot);
    this.booked.set(false);
  }
}
