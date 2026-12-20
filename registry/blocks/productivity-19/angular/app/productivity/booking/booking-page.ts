import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideCheck, LucideChevronLeft, LucideChevronRight } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbGridImports } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";

const days = [
  { id: "d1", label: "Mon 9", available: ["09:00", "09:30", "11:00", "14:00"] },
  { id: "d2", label: "Tue 10", available: ["10:00", "10:30", "15:00"] },
  { id: "d3", label: "Wed 11", available: ["09:00", "13:00", "13:30", "16:00"] },
  { id: "d4", label: "Thu 12", available: ["11:00", "11:30"] },
  { id: "d5", label: "Fri 13", available: ["09:30", "10:00", "14:30", "15:00"] },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-booking-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideChevronLeft, LucideChevronRight, SbBadge, SbButton, SbFieldImports, SbGridImports, SbInput],
  host: { class: "d-contents" },
  template: `
    @if (confirmed() && slot()) {
      <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
        <div
          class="p-5 d-flex flex-column gap-3 text-center"
          style="background: var(--foreground); color: var(--background); border-radius: var(--radius)"
        >
          <div
            class="mx-auto d-flex align-items-center justify-content-center border rounded-circle"
            style="width: 2.5rem; height: 2.5rem; border-color: currentColor"
          >
            <svg lucideCheck [size]="16" aria-hidden="true"></svg>
          </div>
          <h1 class="h3 mb-0" style="letter-spacing: -0.04em; color: inherit">Booking confirmed</h1>
          <p class="small mb-0" style="color: inherit; opacity: 0.85">
            {{ name() }}, you are set for {{ day().label }} at {{ slot() }}. A calendar invite will go to {{ email() }}.
          </p>
          <button
            sbButton
            type="button"
            size="sm"
            class="align-self-center"
            style="--bs-btn-color: var(--foreground); --bs-btn-bg: var(--background); --bs-btn-border-color: var(--background); --bs-btn-hover-color: var(--foreground); --bs-btn-hover-bg: color-mix(in oklab, var(--background) 90%, transparent); --bs-btn-hover-border-color: var(--background)"
            (click)="bookAnother()"
          >
            Book another time
          </button>
        </div>
      </main>
    } @else {
      <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 64rem">
        <header>
          <p class="fg-3 small mb-1">Design systems · 30 min</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Book a call</h1>
        </header>

        <div sbRow class="g-4">
          <div sbCol [lg]="5" class="d-flex flex-column gap-3">
            <div class="d-flex align-items-center justify-content-between">
              <h2 class="h6 mb-0">March 2026</h2>
              <div class="d-flex gap-1">
                <button
                  sbButton
                  type="button"
                  size="icon-sm"
                  variant="outline"
                  [disabled]="dayIndex() === 0"
                  (click)="pickDay(days[dayIndex() - 1].id)"
                  aria-label="Previous day"
                >
                  <svg lucideChevronLeft [size]="14" aria-hidden="true"></svg>
                </button>
                <button
                  sbButton
                  type="button"
                  size="icon-sm"
                  variant="outline"
                  [disabled]="dayIndex() === days.length - 1"
                  (click)="pickDay(days[dayIndex() + 1].id)"
                  aria-label="Next day"
                >
                  <svg lucideChevronRight [size]="14" aria-hidden="true"></svg>
                </button>
              </div>
            </div>
            <div class="d-grid gap-2" style="grid-template-columns: repeat(5, minmax(0, 1fr))">
              @for (item of days; track item.id) {
                <button
                  type="button"
                  class="border p-2 text-center small"
                  [class.bg-1]="item.id === day().id"
                  [class.fw-medium]="item.id === day().id"
                  [class.bg-transparent]="item.id !== day().id"
                  style="border-radius: var(--radius); cursor: pointer"
                  [attr.aria-pressed]="item.id === day().id"
                  (click)="pickDay(item.id)"
                >
                  {{ item.label }}
                </button>
              }
            </div>
            <div>
              <p class="small fw-medium mb-2">Available times</p>
              <div class="d-flex flex-wrap gap-2">
                @for (time of day().available; track time) {
                  <button
                    sbButton
                    type="button"
                    size="sm"
                    [variant]="slot() === time ? 'secondary' : 'outline'"
                    (click)="slot.set(time)"
                  >
                    {{ time }}
                  </button>
                }
              </div>
            </div>
          </div>

          <div sbCol [lg]="7">
            <form
              class="border p-4 d-flex flex-column gap-4 h-100"
              style="border-radius: var(--radius)"
              (submit)="confirm($event)"
            >
              <div class="d-flex align-items-center justify-content-between gap-2">
                <h2 class="h6 mb-0">Your details</h2>
                <span sbBadge variant="outline">{{ slot() ? day().label + " · " + slot() : "Pick a slot" }}</span>
              </div>
              <sb-field>
                <label sbFieldLabel for="booking-name">Name</label>
                <input sbInput id="booking-name" [value]="name()" (input)="name.set(valueOf($event))" autocomplete="name" />
              </sb-field>
              <sb-field>
                <label sbFieldLabel for="booking-email">Email</label>
                <input
                  sbInput
                  id="booking-email"
                  type="email"
                  [value]="email()"
                  (input)="email.set(valueOf($event))"
                  autocomplete="email"
                />
              </sb-field>
              <button sbButton type="submit" [disabled]="!slot() || !name().trim() || !email().trim()">Confirm booking</button>
            </form>
          </div>
        </div>
      </main>
    }
  `,
})
export class BookingPage {
  protected readonly days = days;
  protected readonly dayId = signal(days[0].id);
  protected readonly slot = signal<string | null>(null);
  protected readonly name = signal("");
  protected readonly email = signal("");
  protected readonly confirmed = signal(false);

  protected readonly day = computed(() => days.find((item) => item.id === this.dayId()) ?? days[0]);
  protected readonly dayIndex = computed(() => days.findIndex((item) => item.id === this.dayId()));

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }

  protected pickDay(id: string) {
    this.dayId.set(id);
    this.slot.set(null);
  }

  protected confirm(event: Event) {
    event.preventDefault();
    if (!this.slot() || !this.name().trim() || !this.email().trim()) return;
    this.confirmed.set(true);
  }

  protected bookAnother() {
    this.confirmed.set(false);
    this.slot.set(null);
  }
}
