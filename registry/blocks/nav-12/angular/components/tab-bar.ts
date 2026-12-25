import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideBell, LucideDynamicIcon, LucideHouse, LucideSearch, LucideUser } from "@lucide/angular";

const tabs = [
  { id: "home", label: "Home", icon: LucideHouse, body: "A short home. The bar stays at the bottom of the screen, not of the page." },
  { id: "search", label: "Search", icon: LucideSearch, body: "Search people, projects, and files without leaving the app." },
  { id: "alerts", label: "Alerts", icon: LucideBell, body: "Two new comments on the website redesign." },
  { id: "profile", label: "Profile", icon: LucideUser, body: "Amina Okonkwo, Acme. The current tab is announced to assistive tech." },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-tab-bar",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 align-items-center justify-content-center p-4 bg-1">
      <div class="phone">
        <header class="d-flex align-items-center border-bottom px-4 fw-medium" style="height: 3.5rem">
          {{ tab().label }}
        </header>
        <div class="body">
          <p class="mb-0">{{ tab().body }}</p>
        </div>
        <nav class="bar" aria-label="Primary">
          @for (item of tabs; track item.id) {
            <button
              type="button"
              class="tab"
              [attr.aria-current]="item.id === current() ? 'page' : null"
              (click)="current.set(item.id)"
            >
              <svg [lucideIcon]="item.icon" aria-hidden="true"></svg>
              {{ item.label }}
            </button>
          }
        </nav>
      </div>
    </div>
  `,
  styles: `
    @layer custom {
      .phone {
        position: relative;
        display: flex;
        flex-direction: column;
        width: min(24rem, 100%);
        height: 36rem;
        overflow: hidden;
        background-color: var(--background);
        border: 1px solid var(--border);
        border-radius: var(--radius);
      }

      .body {
        flex: 1 1 auto;
        padding: 1.25rem 1.25rem 5.5rem;
        overflow: auto;
      }

      .bar {
        position: absolute;
        inset-inline: 0;
        inset-block-end: 0;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        padding-bottom: env(safe-area-inset-bottom);
        background-color: var(--background);
        border-block-start: 1px solid var(--border);
      }

      .tab {
        display: flex;
        flex-direction: column;
        gap: 0.125rem;
        align-items: center;
        padding: 0.5rem 0.25rem 0.625rem;
        font-size: 0.75rem;
        line-height: 1rem;
        color: var(--muted-foreground);
        background: transparent;
        border: 0;
        border-radius: var(--bs-radius-3);
      }

      .tab svg {
        width: 1.25rem;
        height: 1.25rem;
      }

      .tab[aria-current="page"] {
        font-weight: 600;
        color: var(--foreground);
      }

      .tab:focus-visible {
        outline: 2px solid var(--ring);
        outline-offset: -2px;
      }
    }
  `,
})
export class TabBar {
  protected readonly tabs = tabs;
  protected readonly current = signal(tabs[0].id);
  protected readonly tab = computed(() => tabs.find((item) => item.id === this.current()) ?? tabs[0]);
}
