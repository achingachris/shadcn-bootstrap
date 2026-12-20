import { ChangeDetectionStrategy, Component } from "@angular/core";

const sessions = [
  ["09:00", "Doors", "Coffee, and a name tag.", "Lobby", false],
  ["09:30", "The state of the work", "Amina Okonkwo opens the day.", "Hall", false],
  ["11:00", "Reviews that end", "Mei Lin on closing a thread.", "Hall", true],
  ["13:00", "Lunch", "Downstairs.", "Courtyard", false],
  ["14:00", "Office hours", "Bring a project. Twenty minutes each.", "Studio", false],
  ["16:30", "The Friday note", "What we will ship next.", "Hall", false],
] as const;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
        <h2 class="mb-0">June 12</h2>
        <p class="fg-3 mb-0">Nairobi · one track</p>
      </header>
      <ol class="list-unstyled mb-0">
        @for (session of sessions; track session[0]) {
          <li
            class="d-flex flex-wrap gap-3 lg:gap-5 py-3 border-top"
            [style]="session[4] ? { background: 'var(--foreground)', color: 'var(--background)', 'padding-inline': '1rem' } : null"
            [attr.aria-current]="session[4] ? 'true' : null"
          >
            <p class="mb-0" style="width: 4.5rem; font-variant-numeric: tabular-nums">{{ session[0] }}</p>
            <div class="flex-grow-1" style="min-width: 14rem">
              <h3 class="h5 mb-1" [style.color]="session[4] ? 'inherit' : null">{{ session[1] }}</h3>
              <p class="mb-0" [style.color]="session[4] ? null : 'var(--muted-foreground)'">{{ session[2] }}</p>
            </div>
            <p class="small mb-0" [style.color]="session[4] ? null : 'var(--muted-foreground)'">
              {{ session[4] ? "Now · " : "" }}{{ session[3] }}
            </p>
          </li>
        }
      </ol>
    </section>
  `,
})
export class HomePage {
  protected readonly sessions = sessions;
}
