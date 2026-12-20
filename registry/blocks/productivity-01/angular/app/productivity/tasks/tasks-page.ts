import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucidePlus } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbInput } from "@/components/ui/input";

type Priority = "High" | "Medium" | "Low";

interface Task {
  id: string;
  title: string;
  section: string;
  priority: Priority;
  done: boolean;
}

const seed: Task[] = [
  { id: "t1", title: "Ship registry manifests for blocks", section: "Today", priority: "High", done: false },
  { id: "t2", title: "Review dark mode on timesheet grid", section: "Today", priority: "Medium", done: false },
  { id: "t3", title: "Draft incident status template", section: "Today", priority: "Low", done: true },
  { id: "t4", title: "Sync calendar booking copy with design", section: "This week", priority: "High", done: false },
  { id: "t5", title: "Audit SQL console empty state", section: "This week", priority: "Medium", done: false },
  { id: "t6", title: "Archive completed sprint notes", section: "Later", priority: "Low", done: false },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-tasks-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, SbBadge, SbButton, SbCheckbox, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 42rem">
      <header class="d-flex flex-column gap-3">
        <div>
          <p class="fg-3 small mb-1">Workspace</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Tasks</h1>
        </div>
        <form class="d-flex flex-wrap gap-2" (submit)="addTask($event)">
          <input
            sbInput
            [value]="draft()"
            (input)="draft.set(valueOf($event))"
            placeholder="Add a task..."
            aria-label="New task title"
            class="flex-grow-1"
            style="min-width: 12rem"
          />
          <select
            class="form-control"
            aria-label="Section"
            style="width: 8.5rem"
            (change)="section.set(valueOf($event))"
          >
            @for (s of sections; track s) {
              <option [value]="s" [selected]="s === section()">{{ s }}</option>
            }
          </select>
          <button sbButton type="submit" size="sm">
            <svg lucidePlus [size]="14" aria-hidden="true"></svg>
            Add
          </button>
        </form>
      </header>

      @for (name of sections; track name) {
        <section class="d-flex flex-column gap-2">
          <div class="d-flex align-items-center justify-content-between border-bottom pb-2">
            <h2 class="h6 mb-0">{{ name }}</h2>
            <span class="fg-3 small">{{ openIn(name) }} open</span>
          </div>
          @if (itemsIn(name).length === 0) {
            <p class="fg-3 small mb-0 py-3">No tasks in this section.</p>
          } @else {
            <ul class="list-unstyled mb-0 d-flex flex-column">
              @for (task of itemsIn(name); track task.id) {
                <li class="d-flex align-items-center gap-3 py-3 border-bottom">
                  <input
                    type="checkbox"
                    sbCheckbox
                    [checked]="task.done"
                    (change)="toggle(task.id)"
                    [attr.aria-label]="'Mark ' + task.title + ' ' + (task.done ? 'incomplete' : 'complete')"
                  />
                  <span
                    class="flex-grow-1 small"
                    [class]="task.done ? 'fg-3 text-decoration-line-through' : 'fw-medium'"
                  >
                    {{ task.title }}
                  </span>
                  <span sbBadge variant="outline">{{ task.priority }}</span>
                </li>
              }
            </ul>
          }
        </section>
      }
    </main>
  `,
})
export class TasksPage {
  protected readonly sections = ["Today", "This week", "Later"];

  protected readonly tasks = signal<Task[]>(seed);
  protected readonly draft = signal("");
  protected readonly section = signal("Today");

  protected addTask(event: Event) {
    event.preventDefault();
    const title = this.draft().trim();
    if (!title) return;
    this.tasks.update((prev) => [
      { id: `t${Date.now()}`, title, section: this.section(), priority: "Medium", done: false },
      ...prev,
    ]);
    this.draft.set("");
  }

  protected toggle(id: string) {
    this.tasks.update((prev) => prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  }

  protected itemsIn(name: string) {
    return this.tasks().filter((t) => t.section === name);
  }

  protected openIn(name: string) {
    return this.itemsIn(name).filter((t) => !t.done).length;
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement | HTMLSelectElement).value;
  }
}
