import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucidePlus, LucideSearch } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbChip } from "@/components/ui/chip";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbInputGroup, SbInputGroupAddon } from "@/components/ui/input-group";
import { SbTextarea } from "@/components/ui/textarea";

interface Note {
  id: string;
  title: string;
  body: string;
  tags: string[];
  updated: string;
}

const seed: Note[] = [
  {
    id: "n1",
    title: "Block composition checklist",
    body: "Vary layouts: hairline list, inverted band, split inspector, table grid. Keep tokens only.",
    tags: ["design", "blocks"],
    updated: "Today",
  },
  {
    id: "n2",
    title: "Meeting with design systems",
    body: "Align on sticky note colors for the whiteboard demo. Prefer bg-1 over custom hex.",
    tags: ["meeting"],
    updated: "Yesterday",
  },
  {
    id: "n3",
    title: "SQL console ideas",
    body: "History on the left, editor on top, results below. Fake query latency is fine.",
    tags: ["dev", "blocks"],
    updated: "Mon",
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-notes-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, LucideSearch, SbBadge, SbButton, SbChip, SbRow, SbCol, SbInput, SbInputGroup, SbInputGroupAddon, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Library</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Notes</h1>
        </div>
        <button sbButton type="button" size="sm" (click)="createNote()">
          <svg lucidePlus [size]="14" aria-hidden="true"></svg>
          New note
        </button>
      </header>

      <div sbRow class="g-4">
        <div sbCol [lg]="4" class="d-flex flex-column gap-3">
          <sb-input-group>
            <sb-input-group-addon>
              <svg lucideSearch [size]="14" aria-hidden="true"></svg>
            </sb-input-group-addon>
            <input
              #queryField
              sbInput
              [value]="query()"
              (input)="query.set(queryField.value)"
              placeholder="Search notes..."
              aria-label="Search notes"
            />
          </sb-input-group>
          <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
            @for (note of visible(); track note.id; let idx = $index) {
              <li [class]="idx > 0 ? 'border-top' : ''">
                <button
                  type="button"
                  class="w-100 text-start border-0 p-3 d-flex flex-column gap-1"
                  [class.bg-1]="note.id === selected().id"
                  [class.bg-transparent]="note.id !== selected().id"
                  style="cursor: pointer"
                  (click)="selectedId.set(note.id)"
                >
                  <span class="small fw-medium">{{ note.title }}</span>
                  <span class="fg-3" style="font-size: 0.75rem">{{ note.updated }}</span>
                </button>
              </li>
            } @empty {
              <li class="p-4 fg-3 small">No notes match your search.</li>
            }
          </ul>
        </div>

        <div sbCol [lg]="8" class="d-flex flex-column gap-3">
          <input
            #titleField
            sbInput
            aria-label="Note title"
            [value]="selected().title"
            (input)="updateSelected({ title: titleField.value })"
            class="border-0 shadow-none px-0 fw-semibold"
            style="font-size: 1.5rem; letter-spacing: -0.03em"
          />
          <div class="d-flex flex-wrap gap-2">
            @for (tag of selected().tags; track tag) {
              <span sbChip>{{ tag }}</span>
            }
            <span sbBadge variant="outline">{{ selected().updated }}</span>
          </div>
          <textarea
            #bodyField
            sbTextarea
            aria-label="Note body"
            rows="14"
            [value]="selected().body"
            (input)="updateSelected({ body: bodyField.value })"
          ></textarea>
        </div>
      </div>
    </main>
  `,
})
export class NotesPage {
  protected readonly notes = signal<Note[]>(seed);
  protected readonly selectedId = signal(seed[0].id);
  protected readonly query = signal("");
  protected readonly selected = computed(() => this.notes().find((note) => note.id === this.selectedId()) ?? this.notes()[0]);

  protected readonly visible = computed(() => {
    const q = this.query().toLowerCase();
    return this.notes().filter(
      (note) =>
        note.title.toLowerCase().includes(q) ||
        note.body.toLowerCase().includes(q) ||
        note.tags.some((tag) => tag.includes(q)),
    );
  });

  protected updateSelected(patch: Partial<Note>) {
    const id = this.selected().id;
    this.notes.update((prev) => prev.map((note) => (note.id === id ? { ...note, ...patch, updated: "Just now" } : note)));
  }

  protected createNote() {
    const id = `n${Date.now()}`;
    const note: Note = { id, title: "Untitled note", body: "", tags: ["draft"], updated: "Just now" };
    this.notes.update((prev) => [note, ...prev]);
    this.selectedId.set(id);
  }
}
