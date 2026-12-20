import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbProgress } from "@/components/ui/progress";

const options = [
  { id: "swiss", label: "Swiss / minimal" },
  { id: "bento", label: "Bento cards" },
  { id: "editorial", label: "Editorial type" },
  { id: "dense", label: "Dense dashboard" },
] as const;

type OptionId = (typeof options)[number]["id"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-polls-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbProgress],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 32rem">
      <header class="mb-4">
        <p class="fg-3 small mb-1">Team poll · {{ total() }} votes</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Which look should the next block set lean into?</h1>
      </header>

      @if (!voted()) {
        <form class="d-flex flex-column gap-3" (submit)="submit($event)">
          <div role="radiogroup" aria-label="Poll options" class="d-flex flex-column gap-2">
            @for (opt of options; track opt.id) {
              <label
                class="border px-3 py-3 d-flex align-items-center gap-3"
                style="border-radius: var(--radius); cursor: pointer"
                [style.border-color]="choice() === opt.id ? 'var(--foreground)' : null"
              >
                <input
                  type="radio"
                  class="radio"
                  name="poll"
                  [value]="opt.id"
                  [checked]="choice() === opt.id"
                  (change)="choice.set(opt.id)"
                />
                <span class="fw-medium">{{ opt.label }}</span>
              </label>
            }
          </div>
          <button sbButton type="submit" [disabled]="!choice()" class="align-self-start">Submit vote</button>
        </form>
      } @else {
        <div class="d-flex flex-column gap-3" aria-live="polite">
          @for (opt of options; track opt.id) {
            <div>
              <div class="d-flex justify-content-between gap-2 mb-1">
                <span class="fw-medium">{{ opt.label }}{{ choice() === opt.id ? " · your vote" : "" }}</span>
                <span class="fg-3 small" style="font-variant-numeric: tabular-nums">{{ percent(opt.id) }}%</span>
              </div>
              <div class="bar" aria-hidden="true">
                <div class="fill" [style.width.%]="percent(opt.id)"></div>
              </div>
              <sb-progress
                [value]="percent(opt.id)"
                class="visually-hidden"
                [attr.aria-label]="opt.label + ': ' + percent(opt.id) + ' percent'"
              />
            </div>
          }
          <button sbButton type="button" variant="outline" class="align-self-start" (click)="voted.set(false)">
            Change vote
          </button>
        </div>
      }
    </main>
  `,
  styles: `
    @layer custom {
      .bar {
        height: 0.5rem;
        border-radius: 999px;
        background: var(--muted);
        overflow: hidden;
      }

      .fill {
        height: 100%;
        background: var(--foreground);
        transition: width 200ms ease;
      }

      @media (prefers-reduced-motion: reduce) {
        .fill {
          transition: none;
        }
      }
    }
  `,
})
export class PollsPage {
  protected readonly options = options;
  protected readonly votes = signal<Record<OptionId, number>>({ swiss: 48, bento: 22, editorial: 19, dense: 11 });
  protected readonly choice = signal<OptionId | null>(null);
  protected readonly voted = signal(false);
  protected readonly total = computed(() => Object.values(this.votes()).reduce((a, b) => a + b, 0));

  protected percent(id: OptionId) {
    return Math.round((this.votes()[id] / this.total()) * 100);
  }

  protected submit(event: Event) {
    event.preventDefault();
    const choice = this.choice();
    if (!choice) return;
    this.votes.update((prev) => ({ ...prev, [choice]: prev[choice] + 1 }));
    this.voted.set(true);
  }
}
