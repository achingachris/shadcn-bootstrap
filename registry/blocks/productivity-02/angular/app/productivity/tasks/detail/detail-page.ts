import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideArrowLeft, LucidePlus } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbSeparator } from "@/components/ui/separator";
import { SbTextarea } from "@/components/ui/textarea";

interface Subtask {
  id: string;
  title: string;
  done: boolean;
}

const activity = [
  { id: "a1", who: "AO", name: "Amara Osei", text: "Moved priority to High", when: "2h ago" },
  { id: "a2", who: "NK", name: "Noah Kim", text: "Added subtask for RTL audit", when: "Yesterday" },
  { id: "a3", who: "PN", name: "Priya Nair", text: "Assigned to Design systems", when: "Mon" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-detail-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideArrowLeft,
    LucidePlus,
    SbAvatarImports,
    SbBadge,
    SbButton,
    SbCheckbox,
    SbFieldImports,
    SbRow,
    SbCol,
    SbInput,
    SbSeparator,
    SbTextarea,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 72rem">
      <div class="d-flex align-items-center gap-2">
        <button sbButton type="button" variant="ghost" size="icon" aria-label="Back to tasks">
          <svg lucideArrowLeft [size]="16" aria-hidden="true"></svg>
        </button>
        <p class="fg-3 small mb-0">Tasks / T-248</p>
      </div>

      <div sbRow class="g-5">
        <div sbCol [lg]="8" class="d-flex flex-column gap-4">
          <input
            sbInput
            aria-label="Task title"
            [value]="title()"
            (input)="title.set(valueOf($event))"
            class="border-0 shadow-none px-0 fw-semibold"
            style="font-size: clamp(1.5rem, 3vw, 1.875rem); letter-spacing: -0.04em"
          />
          <sb-field>
            <label sbFieldLabel for="task-description">Description</label>
            <textarea
              sbTextarea
              id="task-description"
              rows="4"
              [value]="description()"
              (input)="description.set(valueOf($event))"
            ></textarea>
          </sb-field>

          <section class="d-flex flex-column gap-3">
            <div class="d-flex align-items-center justify-content-between">
              <h2 class="h6 mb-0">Subtasks</h2>
              <span class="fg-3 small">{{ doneCount() }}/{{ subtasks().length }}</span>
            </div>
            <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
              @for (sub of subtasks(); track sub.id; let idx = $index) {
                <li class="d-flex align-items-center gap-3 p-3" [class.border-top]="idx > 0">
                  <input
                    type="checkbox"
                    sbCheckbox
                    [checked]="sub.done"
                    (change)="toggleSubtask(sub.id)"
                    [attr.aria-label]="sub.title"
                  />
                  <span class="small" [class.fg-3]="sub.done" [class.text-decoration-line-through]="sub.done">{{
                    sub.title
                  }}</span>
                </li>
              }
            </ul>
            <form class="d-flex gap-2" (submit)="addSubtask($event)">
              <input
                sbInput
                [value]="newSubtask()"
                (input)="newSubtask.set(valueOf($event))"
                placeholder="Add a subtask..."
                aria-label="New subtask"
              />
              <button sbButton type="submit" size="sm" variant="outline">
                <svg lucidePlus [size]="14" aria-hidden="true"></svg>
                Add
              </button>
            </form>
          </section>

          <section class="d-flex flex-column gap-3">
            <h2 class="h6 mb-0">Activity</h2>
            <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
              @for (item of activity; track item.id) {
                <li class="d-flex gap-3">
                  <sb-avatar size="sm">
                    <sb-avatar-fallback>{{ item.who }}</sb-avatar-fallback>
                  </sb-avatar>
                  <div class="flex-grow-1">
                    <p class="small mb-0">
                      <span class="fw-medium">{{ item.name }}</span>{{ " " }}<span class="fg-3">{{ item.text }}</span>
                    </p>
                    <p class="fg-3 mb-0" style="font-size: 0.75rem">{{ item.when }}</p>
                  </div>
                </li>
              }
            </ul>
          </section>
        </div>

        <div sbCol [lg]="4">
          <aside class="border p-4 d-flex flex-column gap-4" style="border-radius: var(--radius)">
            <h2 class="h6 mb-0">Properties</h2>
            <sb-field>
              <label sbFieldLabel for="task-status">Status</label>
              <select id="task-status" class="form-control" (change)="status.set(valueOf($event))">
                @for (option of statuses; track option) {
                  <option [selected]="option === status()">{{ option }}</option>
                }
              </select>
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="task-priority">Priority</label>
              <select id="task-priority" class="form-control" (change)="priority.set(valueOf($event))">
                @for (option of priorities; track option) {
                  <option [selected]="option === priority()">{{ option }}</option>
                }
              </select>
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="task-assignee">Assignee</label>
              <input sbInput id="task-assignee" [value]="assignee()" (input)="assignee.set(valueOf($event))" />
            </sb-field>
            <sb-separator />
            <div class="d-flex flex-wrap gap-2">
              <span sbBadge variant="outline">Design systems</span>
              <span sbBadge variant="outline">Blocks</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  `,
})
export class DetailPage {
  protected readonly activity = activity;
  protected readonly statuses = ["Backlog", "In progress", "Review", "Done"];
  protected readonly priorities = ["High", "Medium", "Low"];

  protected readonly title = signal("Ship registry manifests for blocks");
  protected readonly description = signal(
    "Finish the productivity category so every catalog entry has a React page and a valid block manifest.",
  );
  protected readonly status = signal("In progress");
  protected readonly priority = signal("High");
  protected readonly assignee = signal("Amara Osei");
  protected readonly subtasks = signal<Subtask[]>([
    { id: "s1", title: "Write task list block", done: true },
    { id: "s2", title: "Write task detail properties", done: false },
    { id: "s3", title: "Typecheck React pages", done: false },
  ]);
  protected readonly newSubtask = signal("");
  protected readonly doneCount = computed(() => this.subtasks().filter((s) => s.done).length);

  protected addSubtask(event: Event) {
    event.preventDefault();
    const clean = this.newSubtask().trim();
    if (!clean) return;
    this.subtasks.update((prev) => [...prev, { id: `s${Date.now()}`, title: clean, done: false }]);
    this.newSubtask.set("");
  }

  protected toggleSubtask(id: string) {
    this.subtasks.update((prev) => prev.map((s) => (s.id === id ? { ...s, done: !s.done } : s)));
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).value;
  }
}
