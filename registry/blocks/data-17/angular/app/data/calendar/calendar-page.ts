import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

type ViewMode = "Month" | "Week" | "Day" | "Agenda";

const events = [
  { day: 4, time: "09:30", title: "Design critique", tag: "Design" },
  { day: 6, time: "14:00", title: "v2.18 deploy window", tag: "Release" },
  { day: 11, time: "10:00", title: "Enterprise QBR: Northwind", tag: "Customer" },
  { day: 14, time: "15:30", title: "Architecture review", tag: "Engineering" },
  { day: 18, time: "11:00", title: "Security tabletop drill", tag: "Security" },
  { day: 22, time: "13:00", title: "Sprint 15 planning", tag: "Planning" },
];

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-calendar-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">May 2026</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Calendar</h1>
        </div>
        <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)" role="group" aria-label="Calendar view">
          @for (mode of modes; track mode) {
            <button sbButton type="button" size="sm" [variant]="view() === mode ? 'default' : 'ghost'" (click)="view.set(mode)">{{ mode }}</button>
          }
        </div>
      </header>

      @if (view() === "Month") {
        <div class="border overflow-x-auto" style="border-radius: var(--radius)">
          <div style="display: grid; grid-template-columns: repeat(7, minmax(6.5rem, 1fr))">
            @for (d of weekdays; track d) {
              <div class="px-3 py-2 border-bottom bg-1 fg-3 small fw-medium">{{ d }}</div>
            }
            @for (day of days; track day) {
              <button
                type="button"
                (click)="selectedDay.set(day)"
                [class]="'text-start border-0 border-bottom border-end p-2 d-flex flex-column gap-1 ' + (selectedDay() === day ? 'bg-1' : 'bg-body')"
                style="min-height: 5.25rem; cursor: pointer"
              >
                <span [class]="'small font-monospace ' + (selectedDay() === day ? 'fw-bold' : 'fg-3')">{{ day }}</span>
                @for (ev of eventsOn(day); track ev.title) {
                  <span class="px-2 py-1 bg-1 border small text-truncate w-100" style="border-radius: var(--radius); font-size: 0.75rem">{{ ev.time }} {{ ev.title }}</span>
                }
              </button>
            }
          </div>
        </div>
      }

      @if (view() === "Week") {
        <div class="border overflow-x-auto" style="border-radius: var(--radius)">
          <div style="display: grid; grid-template-columns: repeat(7, minmax(7rem, 1fr))">
            @for (day of week; track day; let idx = $index) {
              <div class="p-3 border-end" style="min-height: 14rem">
                <p class="small fg-3 mb-2">{{ weekdays[idx] }} <strong class="fg-body font-monospace">{{ day }}</strong></p>
                <div class="d-flex flex-column gap-2">
                  @for (ev of eventsOn(day); track ev.title) {
                    <div class="border p-2 bg-1 small" style="border-radius: var(--radius)">
                      <span class="font-monospace fg-3 d-block" style="font-size: 0.75rem">{{ ev.time }}</span>
                      <span class="fw-medium">{{ ev.title }}</span>
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        </div>
      }

      @if (view() === "Day") {
        <section class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
          <h2 class="h5 mb-0">May {{ selectedDay() }}, 2026</h2>
          @for (ev of dayEvents(); track ev.title) {
            <div class="border-top pt-3 d-flex align-items-center justify-content-between">
              <div>
                <span class="font-monospace small fg-3 me-3">{{ ev.time }}</span>
                <span class="fw-medium">{{ ev.title }}</span>
              </div>
              <span sbBadge variant="outline">{{ ev.tag }}</span>
            </div>
          } @empty {
            <p class="fg-3 small mb-0">No events scheduled on May {{ selectedDay() }}. Select another day in Month view.</p>
          }
        </section>
      }

      @if (view() === "Agenda") {
        <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
          @for (ev of events; track ev.title; let idx = $index) {
            <li [class]="'p-3 d-flex flex-wrap align-items-center justify-content-between gap-2 ' + (idx > 0 ? 'border-top' : '')">
              <div class="d-flex align-items-center gap-3 small">
                <span class="font-monospace fg-3" style="min-width: 7rem">May {{ ev.day }} · {{ ev.time }}</span>
                <span class="fw-medium">{{ ev.title }}</span>
              </div>
              <span sbBadge variant="outline">{{ ev.tag }}</span>
            </li>
          }
        </ul>
      }
    </main>
  `,
})
export class CalendarPage {
  protected readonly events = events;
  protected readonly weekdays = weekdays;
  protected readonly modes: ViewMode[] = ["Month", "Week", "Day", "Agenda"];
  protected readonly days = Array.from({ length: 28 }, (_, i) => i + 1);
  protected readonly week = [4, 5, 6, 7, 8, 9, 10];

  protected readonly view = signal<ViewMode>("Month");
  protected readonly selectedDay = signal(6);
  protected readonly dayEvents = computed(() => this.eventsOn(this.selectedDay()));

  protected eventsOn(day: number) {
    return events.filter((e) => e.day === day);
  }
}
