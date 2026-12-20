import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";

const steps = [
  {
    id: "search",
    title: "Search anything",
    body: "Jump to projects, people, and settings from one field.",
  },
  {
    id: "metrics",
    title: "Watch the pulse",
    body: "These three numbers update every hour from billing and support.",
  },
  {
    id: "actions",
    title: "Primary actions live here",
    body: "Invite people or create a project without leaving the home page.",
  },
] as const;

const metrics = [
  ["Open tasks", "18"],
  ["Seats used", "38"],
  ["NPS", "64"],
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-product-tour-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCardImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9 position-relative">
      @if (running()) {
        <div class="veil" aria-hidden="true"></div>
      }

      <div class="mx-auto position-relative" style="max-width: 56rem" [style.z-index]="running() ? 2 : null">
        <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
          <div>
            <p class="fg-3 small mb-2">Home</p>
            <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Northwind</h1>
          </div>
          <div id="tour-actions" class="d-flex gap-2" [class.spotlight]="running() && step().id === 'actions'">
            <button sbButton variant="outline">Invite</button>
            <button sbButton>New project</button>
          </div>
        </div>

        <div class="mb-5 position-relative">
          <label class="visually-hidden" for="tour-search">Search</label>
          <input
            id="tour-search"
            class="form-control"
            [class.spotlight]="running() && step().id === 'search'"
            placeholder="Search projects, people, settings"
            readonly
          />
          @if (running() && step().id === "search") {
            <sb-card class="coach">
              <sb-card-header>
                <sb-card-title>Step {{ active() + 1 }} of {{ steps.length }}</sb-card-title>
                <sb-card-description>{{ step().title }}</sb-card-description>
              </sb-card-header>
              <sb-card-content>
                <p class="small mb-0">{{ step().body }}</p>
              </sb-card-content>
              <sb-card-footer class="d-flex justify-content-between gap-2">
                <button sbButton size="sm" variant="ghost" (click)="running.set(false)">Skip</button>
                <button sbButton size="sm" (click)="active.set(1)">Next</button>
              </sb-card-footer>
            </sb-card>
          }
        </div>

        <div sbRow [gutter]="4" id="tour-metrics" [class.spotlight]="running() && step().id === 'metrics'">
          @for (metric of metrics; track metric[0]) {
            <div sbCol [span]="12" [md]="4">
              <div class="border-top pt-3">
                <p class="fg-3 small mb-1">{{ metric[0] }}</p>
                <p class="h4 mb-0" style="letter-spacing: -0.03em">{{ metric[1] }}</p>
              </div>
            </div>
          }
        </div>
        @if (running() && step().id === "metrics") {
          <sb-card class="coach">
            <sb-card-header>
              <sb-card-title>Step {{ active() + 1 }} of {{ steps.length }}</sb-card-title>
              <sb-card-description>{{ step().title }}</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <p class="small mb-0">{{ step().body }}</p>
            </sb-card-content>
            <sb-card-footer class="d-flex justify-content-between gap-2">
              <button sbButton size="sm" variant="ghost" (click)="active.set(0)">Back</button>
              <button sbButton size="sm" (click)="active.set(2)">Next</button>
            </sb-card-footer>
          </sb-card>
        }

        @if (running() && step().id === "actions") {
          <sb-card class="coach" style="right: 0">
            <sb-card-header>
              <sb-card-title>Step {{ active() + 1 }} of {{ steps.length }}</sb-card-title>
              <sb-card-description>{{ step().title }}</sb-card-description>
            </sb-card-header>
            <sb-card-content>
              <p class="small mb-0">{{ step().body }}</p>
            </sb-card-content>
            <sb-card-footer class="d-flex justify-content-between gap-2">
              <button sbButton size="sm" variant="ghost" (click)="active.set(1)">Back</button>
              <button sbButton size="sm" (click)="running.set(false)">Done</button>
            </sb-card-footer>
          </sb-card>
        }

        @if (!running()) {
          <button sbButton class="mt-6" variant="outline" (click)="restart()">Restart tour</button>
        }
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .spotlight {
        position: relative;
        z-index: 2;
        outline: 2px solid var(--foreground);
        outline-offset: 4px;
        border-radius: calc(var(--radius) + 2px);
        background: var(--background);
      }

      .veil {
        position: fixed;
        inset: 0;
        z-index: 1;
        background: color-mix(in oklch, var(--foreground) 28%, transparent);
      }

      .coach {
        position: absolute;
        z-index: 3;
        width: min(100%, 18rem);
        margin-top: 0.75rem;
      }

      @media (prefers-reduced-motion: reduce) {
        .spotlight {
          transition: none;
        }
      }
    }
  `,
})
export class ProductTourPage {
  protected readonly steps = steps;
  protected readonly metrics = metrics;
  protected readonly active = signal(0);
  protected readonly running = signal(true);
  protected readonly step = computed(() => steps[this.active()]);

  protected restart() {
    this.running.set(true);
    this.active.set(0);
  }
}
