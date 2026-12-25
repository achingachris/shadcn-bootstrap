import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideBold, LucideItalic, LucideList, LucideListOrdered, LucideUnderline } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-rich-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideBold, LucideItalic, LucideList, LucideListOrdered, LucideUnderline, SbButton, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 40rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Rich text</h1>
        <p class="fg-3 mb-0">Toolbar applies formatting to the selection.</p>
      </header>

      <div class="border" style="border-radius: var(--radius)">
        <div class="d-flex flex-wrap align-items-center gap-1 p-2 border-bottom" role="toolbar" aria-label="Formatting">
          <button sbButton type="button" size="sm" variant="ghost" aria-label="Bold" (click)="run('bold')">
            <svg lucideBold [size]="14" aria-hidden="true"></svg>
          </button>
          <button sbButton type="button" size="sm" variant="ghost" aria-label="Italic" (click)="run('italic')">
            <svg lucideItalic [size]="14" aria-hidden="true"></svg>
          </button>
          <button sbButton type="button" size="sm" variant="ghost" aria-label="Underline" (click)="run('underline')">
            <svg lucideUnderline [size]="14" aria-hidden="true"></svg>
          </button>
          <sb-separator orientation="vertical" class="mx-1 align-self-stretch" />
          <button sbButton type="button" size="sm" variant="ghost" aria-label="Bullet list" (click)="run('insertUnorderedList')">
            <svg lucideList [size]="14" aria-hidden="true"></svg>
          </button>
          <button sbButton type="button" size="sm" variant="ghost" aria-label="Numbered list" (click)="run('insertOrderedList')">
            <svg lucideListOrdered [size]="14" aria-hidden="true"></svg>
          </button>
        </div>
        <!-- Static content: Angular renders it once and leaves the editable DOM to the browser. -->
        <div
          class="editor"
          contenteditable="true"
          role="textbox"
          aria-multiline="true"
          aria-label="Post body"
          data-placeholder="Write your post"
        >
          <p>Ship the form blocks with clear labels and short helper text.</p>
        </div>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .editor {
        min-height: 12rem;
        padding: 1rem 1.25rem;
        outline: none;
      }

      .editor:focus-visible {
        box-shadow: inset 0 0 0 2px var(--ring);
      }
    }
  `,
})
export class RichPage {
  protected run(command: string, value?: string) {
    document.execCommand(command, false, value);
  }
}
