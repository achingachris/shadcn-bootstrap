import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideArrowLeft, LucideArrowRight, LucidePlus } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";

type Stage = "Backlog" | "In Progress" | "Review" | "Done";

interface CardItem {
  id: string;
  title: string;
  tag: string;
  stage: Stage;
}

const stages: Stage[] = ["Backlog", "In Progress", "Review", "Done"];

const seed: CardItem[] = [
  { id: "K-101", title: "Audit RTL padding on sidebar", tag: "CSS", stage: "Backlog" },
  { id: "K-102", title: "Add SCIM group mapping", tag: "Auth", stage: "In Progress" },
  { id: "K-103", title: "Benchmark 1k-row virtual table", tag: "Perf", stage: "In Progress" },
  { id: "K-104", title: "Publish v0.0.6 changelog", tag: "Docs", stage: "Review" },
  { id: "K-105", title: "Migrate dark theme tokens", tag: "Tokens", stage: "Done" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-kanban-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowLeft, LucideArrowRight, LucidePlus, SbBadge, SbButton, SbRow, SbCol, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 78rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Sprint 14</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Kanban board</h1>
        </div>
        <form class="d-flex gap-2" (submit)="addCard($event)">
          <input
            sbInput
            [value]="title()"
            (input)="onTitle($event)"
            placeholder="Add card to Backlog..."
            aria-label="New card title"
            style="width: 14rem"
          />
          <button sbButton type="submit" size="sm">
            <svg lucidePlus [size]="14" aria-hidden="true"></svg>
            Add
          </button>
        </form>
      </header>

      <div sbRow class="g-3">
        @for (stage of stages; track stage; let stageIndex = $index) {
          <div sbCol [sm]="6" [lg]="3">
            <section class="bg-1 border p-3 h-100 d-flex flex-column gap-3" style="border-radius: var(--radius)">
              <div class="d-flex align-items-center justify-content-between">
                <h2 class="h6 mb-0">{{ stage }}</h2>
                <span sbBadge variant="outline">{{ itemsIn(stage).length }}</span>
              </div>

              <div class="d-flex flex-column gap-2">
                @for (card of itemsIn(stage); track card.id) {
                  <article class="bg-body border p-3 d-flex flex-column gap-2" style="border-radius: var(--radius)">
                    <div class="d-flex align-items-center justify-content-between">
                      <span class="fg-3 font-monospace" style="font-size: 0.75rem">{{ card.id }}</span>
                      <span sbBadge variant="outline">{{ card.tag }}</span>
                    </div>
                    <p class="small fw-medium mb-0">{{ card.title }}</p>
                    <div class="d-flex justify-content-between pt-1">
                      <button
                        sbButton
                        type="button"
                        size="icon-sm"
                        variant="ghost"
                        [disabled]="stageIndex === 0"
                        (click)="move(card.id, -1)"
                        [attr.aria-label]="'Move ' + card.title + ' left'"
                      >
                        <svg lucideArrowLeft [size]="13" aria-hidden="true"></svg>
                      </button>
                      <button
                        sbButton
                        type="button"
                        size="icon-sm"
                        variant="ghost"
                        [disabled]="stageIndex === stages.length - 1"
                        (click)="move(card.id, 1)"
                        [attr.aria-label]="'Move ' + card.title + ' right'"
                      >
                        <svg lucideArrowRight [size]="13" aria-hidden="true"></svg>
                      </button>
                    </div>
                  </article>
                }
              </div>
            </section>
          </div>
        }
      </div>
    </main>
  `,
})
export class KanbanPage {
  protected readonly stages = stages;
  protected readonly cards = signal<CardItem[]>(seed);
  protected readonly title = signal("");

  protected itemsIn(stage: Stage) {
    return this.cards().filter((c) => c.stage === stage);
  }

  protected onTitle(event: Event) {
    this.title.set((event.target as HTMLInputElement).value);
  }

  protected move(id: string, delta: -1 | 1) {
    this.cards.update((prev) =>
      prev.map((card) => {
        if (card.id !== id) return card;
        const nextIdx = stages.indexOf(card.stage) + delta;
        if (nextIdx < 0 || nextIdx >= stages.length) return card;
        return { ...card, stage: stages[nextIdx] };
      }),
    );
  }

  protected addCard(event: Event) {
    event.preventDefault();
    const clean = this.title().trim();
    if (!clean) return;
    this.cards.update((prev) => [{ id: `K-${106 + prev.length}`, title: clean, tag: "Task", stage: "Backlog" }, ...prev]);
    this.title.set("");
  }
}
