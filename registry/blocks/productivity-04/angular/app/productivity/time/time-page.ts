import { ChangeDetectionStrategy, Component, computed, effect, signal } from "@angular/core";
import { LucidePause, LucidePlay, LucideSquare } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

interface Entry {
  id: string;
  project: string;
  note: string;
  minutes: number;
}

const seed: Entry[] = [
  { id: "e1", project: "Blocks catalog", note: "Task list block", minutes: 95 },
  { id: "e2", project: "Theme generator", note: "Font picker polish", minutes: 40 },
  { id: "e3", project: "Docs coverage", note: "Bootstrap forms menu", minutes: 55 },
];

function formatTime(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

function formatMinutes(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-time-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePause, LucidePlay, LucideSquare, SbBadge, SbButton, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 40rem">
      <header>
        <p class="fg-3 small mb-1">Today</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Time tracker</h1>
      </header>

      <section
        class="p-4 md:p-5 d-flex flex-column gap-4"
        style="background: var(--foreground); color: var(--background); border-radius: var(--radius)"
      >
        <div class="d-flex align-items-end justify-content-between gap-3">
          <div>
            <p class="small mb-1" style="opacity: 0.7">Running timer</p>
            <p class="mb-0 font-monospace fw-semibold" style="font-size: 2.25rem; letter-spacing: -0.04em; color: inherit">
              {{ formatTime(seconds()) }}
            </p>
          </div>
          <span sbBadge variant="outline" style="color: inherit; border-color: currentColor">
            {{ formatMinutes(todayTotal()) }} today
          </span>
        </div>

        <div class="d-grid gap-3" style="grid-template-columns: 1fr">
          <sb-field>
            <label sbFieldLabel for="timer-project" style="color: inherit">Project</label>
            <input
              sbInput
              id="timer-project"
              [value]="project()"
              (input)="project.set(valueOf($event))"
              style="background: transparent; color: inherit; border-color: color-mix(in oklab, var(--background) 35%, transparent)"
            />
          </sb-field>
          <sb-field>
            <label sbFieldLabel for="timer-note" style="color: inherit">Note</label>
            <input
              sbInput
              id="timer-note"
              [value]="note()"
              (input)="note.set(valueOf($event))"
              placeholder="What are you working on?"
              style="background: transparent; color: inherit; border-color: color-mix(in oklab, var(--background) 35%, transparent)"
            />
          </sb-field>
        </div>

        <div class="d-flex flex-wrap gap-2">
          <button
            sbButton
            type="button"
            size="sm"
            style="--bs-btn-color: var(--foreground); --bs-btn-bg: var(--background); --bs-btn-border-color: var(--background); --bs-btn-hover-color: var(--foreground); --bs-btn-hover-bg: color-mix(in oklab, var(--background) 90%, transparent); --bs-btn-hover-border-color: var(--background)"
            (click)="running.set(!running())"
          >
            @if (running()) {
              <svg lucidePause [size]="14" aria-hidden="true"></svg>
            } @else {
              <svg lucidePlay [size]="14" aria-hidden="true"></svg>
            }
            {{ running() ? "Pause" : "Start" }}
          </button>
          <button
            sbButton
            type="button"
            size="sm"
            variant="outline"
            style="color: inherit; border-color: currentColor; background: transparent"
            (click)="stopAndSave()"
          >
            <svg lucideSquare [size]="14" aria-hidden="true"></svg>
            Stop and save
          </button>
        </div>
      </section>

      <section class="d-flex flex-column gap-2">
        <div class="d-flex align-items-center justify-content-between border-bottom pb-2">
          <h2 class="h6 mb-0">Today's entries</h2>
          <span class="fg-3 small">{{ entries().length }} logged</span>
        </div>
        @if (entries().length === 0) {
          <p class="fg-3 small mb-0 py-4">No entries yet. Start the timer to log your first block.</p>
        } @else {
          <ul class="list-unstyled mb-0">
            @for (entry of entries(); track entry.id) {
              <li class="d-flex align-items-center justify-content-between gap-3 py-3 border-bottom">
                <div>
                  <p class="small fw-medium mb-0">{{ entry.project }}</p>
                  <p class="fg-3 small mb-0">{{ entry.note }}</p>
                </div>
                <span class="font-monospace small">{{ formatMinutes(entry.minutes) }}</span>
              </li>
            }
          </ul>
        }
      </section>
    </main>
  `,
})
export class TimePage {
  protected readonly formatTime = formatTime;
  protected readonly formatMinutes = formatMinutes;

  protected readonly entries = signal<Entry[]>(seed);
  protected readonly project = signal("Blocks catalog");
  protected readonly note = signal("");
  protected readonly seconds = signal(0);
  protected readonly running = signal(false);

  protected readonly todayTotal = computed(
    () => this.entries().reduce((sum, e) => sum + e.minutes, 0) + Math.floor(this.seconds() / 60),
  );

  constructor() {
    // Ticks once a second while running; the cleanup clears the interval on pause and on destroy.
    effect((onCleanup) => {
      if (!this.running()) return;
      const id = window.setInterval(() => this.seconds.update((s) => s + 1), 1000);
      onCleanup(() => window.clearInterval(id));
    });
  }

  protected stopAndSave() {
    const seconds = this.seconds();
    if (seconds < 1) {
      this.running.set(false);
      return;
    }
    const minutes = Math.max(1, Math.round(seconds / 60));
    this.entries.update((prev) => [
      { id: `e${Date.now()}`, project: this.project(), note: this.note().trim() || "Untitled entry", minutes },
      ...prev,
    ]);
    this.seconds.set(0);
    this.running.set(false);
    this.note.set("");
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
