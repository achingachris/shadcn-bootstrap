import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideArrowRight, LucideCircleCheck } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbProgress } from "@/components/ui/progress";

const initialTasks = [
  { id: "workspace", title: "Confirm workspace details", note: "Set the name, URL, and default timezone.", time: "1 min", done: true },
  { id: "passkey", title: "Add a passkey or 2FA", note: "Protect reviews and billing with hardware-backed sign-in.", time: "1 min", done: true },
  { id: "project", title: "Create your first brief", note: "Start from a blank note or import a Markdown document.", time: "2 min", done: false },
  { id: "teammates", title: "Invite two teammates", note: "Bring someone who reviews your drafts each week.", time: "1 min", done: false },
  { id: "friday", title: "Schedule the Friday note", note: "Pick a delivery time and who receives the digest.", time: "1 min", done: false },
];

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-checklist-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, LucideCircleCheck, SbBadge, SbButton, SbCheckbox, SbRow, SbCol, SbProgress],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <div class="w-100" style="max-width: 60rem">
        @if (dismissed()) {
          <div
            role="status"
            class="border-top border-bottom py-5 d-flex flex-wrap align-items-center justify-content-between gap-3"
          >
            <p class="mb-0">Checklist dismissed. You can reopen it anytime from Workspace settings.</p>
            <button sbButton type="button" variant="outline" size="sm" (click)="dismissed.set(false)">
              Show checklist
            </button>
          </div>
        } @else {
          <div sbRow [gutter]="6" class="align-items-start">
            <div sbCol [span]="12" [lg]="4">
              <div class="d-flex flex-column gap-4">
                <div>
                  <p class="fg-3 small mb-2">Getting started</p>
                  <p
                    class="mb-1 fw-semibold"
                    style="font-size: clamp(2.5rem, 5vw, 3.75rem); letter-spacing: -0.05em; line-height: 1; font-variant-numeric: tabular-nums"
                  >
                    {{ completed() }}/{{ tasks().length }}
                  </p>
                  <p class="fg-3 small mb-0">
                    {{ completed() === tasks().length ? "All steps complete." : tasks().length - completed() + " steps remaining" }}
                  </p>
                </div>

                <sb-progress [value]="percent()" aria-label="Onboarding checklist progress" />

                <p class="fg-3 small mb-0" style="line-height: 1.55">
                  Complete these in any order. Everything stays editable after setup.
                </p>

                <div>
                  <button sbButton type="button" variant="ghost" size="sm" class="px-0" (click)="dismissed.set(true)">
                    Dismiss checklist
                  </button>
                </div>
              </div>
            </div>

            <div sbCol [span]="12" [lg]="8">
              <h1 class="visually-hidden">Onboarding checklist</h1>
              <ul class="list-unstyled mb-0">
                @for (task of tasks(); track task.id) {
                  <li class="border-top py-4 d-flex align-items-start justify-content-between gap-3">
                    <div class="d-flex align-items-start gap-3">
                      <input
                        type="checkbox"
                        sbCheckbox
                        [id]="'task-' + task.id"
                        class="mt-1"
                        [checked]="task.done"
                        (change)="toggle(task.id)"
                      />
                      <div>
                        <label
                          [attr.for]="'task-' + task.id"
                          [class]="task.done ? 'fw-medium fg-3 text-decoration-line-through d-block' : 'fw-medium d-block'"
                          style="cursor: pointer"
                        >
                          {{ task.title }}
                        </label>
                        <p class="fg-3 small mb-0 mt-1">{{ task.note }}</p>
                      </div>
                    </div>
                    <div class="d-flex align-items-center gap-2 flex-shrink-0">
                      <span class="fg-3 small d-none sm:d-inline" style="font-variant-numeric: tabular-nums">
                        {{ task.time }}
                      </span>
                      @if (task.done) {
                        <span sbBadge variant="secondary">Done</span>
                      } @else {
                        <button sbButton type="button" variant="outline" size="sm" (click)="toggle(task.id)">
                          Start
                          <svg lucideArrowRight [size]="14" aria-hidden="true"></svg>
                        </button>
                      }
                    </div>
                  </li>
                }
              </ul>

              @if (completed() === tasks().length) {
                <div role="status" class="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
                  <span class="d-inline-flex align-items-center gap-2 fw-medium">
                    <svg lucideCircleCheck [size]="16" aria-hidden="true"></svg>
                    Northwind is ready for your team.
                  </span>
                  <a sbButton href="#">Open workspace</a>
                </div>
              }
            </div>
          </div>
        }
      </div>
    </main>
  `,
})
export class ChecklistPage {
  protected readonly tasks = signal(initialTasks);
  protected readonly dismissed = signal(false);
  protected readonly completed = computed(() => this.tasks().filter((task) => task.done).length);
  protected readonly percent = computed(() => Math.round((this.completed() / this.tasks().length) * 100));

  protected toggle(id: string) {
    this.tasks.update((current) => current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  }
}
