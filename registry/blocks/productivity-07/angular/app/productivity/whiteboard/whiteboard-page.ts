import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideMousePointer2, LucideStickyNote, LucideTrash2, LucideType } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbButtonGroupImports } from "@/components/ui/button-group";

type Tool = "select" | "note" | "text";

interface Note {
  id: string;
  text: string;
  x: number;
  y: number;
  tone: "bg-1" | "bg-body";
}

const seed: Note[] = [
  { id: "n1", text: "Ship productivity blocks before overlays", x: 8, y: 12, tone: "bg-1" },
  { id: "n2", text: "Keep compositions varied across the set", x: 36, y: 28, tone: "bg-body" },
  { id: "n3", text: "Inverted surface for the timer only", x: 62, y: 16, tone: "bg-1" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-whiteboard-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideMousePointer2, LucideStickyNote, LucideTrash2, LucideType, SbButton, SbButtonGroupImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 72rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Workshop</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Whiteboard</h1>
        </div>
        <div class="d-flex flex-wrap gap-2">
          <sb-button-group>
            <button
              sbButton
              type="button"
              size="sm"
              [variant]="tool() === 'select' ? 'secondary' : 'outline'"
              [attr.aria-pressed]="tool() === 'select'"
              (click)="tool.set('select')"
            >
              <svg lucideMousePointer2 [size]="14" aria-hidden="true"></svg>
              Select
            </button>
            <button
              sbButton
              type="button"
              size="sm"
              [variant]="tool() === 'note' ? 'secondary' : 'outline'"
              [attr.aria-pressed]="tool() === 'note'"
              (click)="tool.set('note')"
            >
              <svg lucideStickyNote [size]="14" aria-hidden="true"></svg>
              Sticky
            </button>
            <button
              sbButton
              type="button"
              size="sm"
              [variant]="tool() === 'text' ? 'secondary' : 'outline'"
              [attr.aria-pressed]="tool() === 'text'"
              disabled
              title="Text tool is a placeholder in this demo"
              (click)="tool.set('text')"
            >
              <svg lucideType [size]="14" aria-hidden="true"></svg>
              Text
            </button>
          </sb-button-group>
          <button sbButton type="button" size="sm" variant="outline" [disabled]="!selectedId()" (click)="removeSelected()">
            <svg lucideTrash2 [size]="14" aria-hidden="true"></svg>
            Delete
          </button>
        </div>
      </header>

      <div
        class="border canvas"
        role="application"
        aria-label="Whiteboard canvas. Choose Sticky then click to add a note."
        (click)="addNote($event)"
      >
        @for (note of notes(); track note.id) {
          <textarea
            #textField
            class="note"
            [class]="note.tone"
            [style.left.%]="note.x"
            [style.top.%]="note.y"
            [style.outline]="selectedId() === note.id ? '2px solid var(--foreground)' : null"
            [style.outline-offset]="selectedId() === note.id ? '2px' : null"
            [value]="note.text"
            aria-label="Sticky note"
            (click)="$event.stopPropagation(); selectNote(note.id)"
            (input)="updateText(note.id, textField.value)"
          ></textarea>
        }
      </div>

      <p class="fg-3 small mb-0">
        {{ tool() === "note" ? "Click the canvas to place a sticky note." : notes().length + " notes on the board." }}
      </p>
    </main>
  `,
  styles: `
    @layer custom {
      .canvas {
        position: relative;
        min-height: 28rem;
        background-color: var(--background);
        background-image:
          linear-gradient(color-mix(in oklab, var(--border) 70%, transparent) 1px, transparent 1px),
          linear-gradient(90deg, color-mix(in oklab, var(--border) 70%, transparent) 1px, transparent 1px);
        background-size: 24px 24px;
        border-radius: var(--radius);
        overflow: hidden;
      }

      .note {
        position: absolute;
        width: 10.5rem;
        min-height: 7.5rem;
        padding: 0.75rem;
        border: 1px solid var(--border);
        border-radius: calc(var(--radius) * 0.75);
        box-shadow: none;
        resize: none;
        font: inherit;
        font-size: 0.875rem;
        line-height: 1.4;
        color: var(--foreground);
      }

      .note:focus-visible {
        outline: 2px solid var(--ring);
        outline-offset: 2px;
      }

      @media (prefers-reduced-motion: no-preference) {
        .note {
          transition: transform 160ms ease, box-shadow 160ms ease;
        }
      }
    }
  `,
})
export class WhiteboardPage {
  protected readonly tool = signal<Tool>("select");
  protected readonly notes = signal<Note[]>(seed);
  protected readonly selectedId = signal<string | null>("n1");

  protected addNote(event: MouseEvent) {
    if (this.tool() !== "note") return;
    const rect = (event.currentTarget as HTMLDivElement).getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const id = `n${Date.now()}`;
    this.notes.update((prev) => [...prev, { id, text: "New sticky", x: Math.min(x, 78), y: Math.min(y, 70), tone: "bg-1" }]);
    this.selectedId.set(id);
    this.tool.set("select");
  }

  protected removeSelected() {
    const id = this.selectedId();
    if (!id) return;
    this.notes.update((prev) => prev.filter((note) => note.id !== id));
    this.selectedId.set(null);
  }

  protected selectNote(id: string) {
    this.selectedId.set(id);
    this.tool.set("select");
  }

  protected updateText(id: string, text: string) {
    this.notes.update((prev) => prev.map((item) => (item.id === id ? { ...item, text } : item)));
  }
}
