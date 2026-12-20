import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
// lucideEllipsis is lucide-react's MoreHorizontal (@lucide/angular keeps that name only as a deprecated alias).
import { LucideEllipsis } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";

const notes = [
  { id: "n1", title: "Sprint retro notes", meta: "Edited 2h ago" },
  { id: "n2", title: "Vendor follow-ups", meta: "Edited yesterday" },
  { id: "n3", title: "Launch checklist", meta: "Edited Mon" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-action-sheet-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideEllipsis, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
      <div class="frame" aria-label="Phone preview">
        <header class="px-3 py-3 border-bottom d-flex align-items-center justify-content-between gap-2">
          <div>
            <p class="fg-3 small mb-0">Files</p>
            <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Notes</h1>
          </div>
          <button
            sbButton
            type="button"
            size="icon"
            variant="ghost"
            aria-label="Open actions for Launch checklist"
            [attr.aria-expanded]="open()"
            (click)="open.set(true)"
          >
            <svg lucideEllipsis [size]="18" aria-hidden="true"></svg>
          </button>
        </header>

        <ul class="list-unstyled mb-0 flex-fill overflow-auto px-3">
          @for (note of notes; track note.id; let index = $index) {
            <li class="py-3" [class.border-top]="index > 0">
              <p class="mb-0 fw-medium">{{ note.title }}</p>
              <p class="fg-3 small mb-0">{{ note.meta }}</p>
            </li>
          }
        </ul>

        <p class="px-3 py-3 border-top small fg-3 mb-0" role="status">
          {{ status() }}
        </p>

        @if (open()) {
          <button type="button" class="scrim" aria-label="Dismiss action sheet" (click)="open.set(false)"></button>
          <div class="sheet" role="dialog" aria-modal="true" aria-label="Note actions">
            <div class="group">
              <button type="button" class="action" (click)="run('Share')">Share</button>
              <button type="button" class="action" (click)="run('Duplicate')">Duplicate</button>
              <button type="button" class="action destructive" (click)="run('Delete')">Delete note</button>
            </div>
            <button type="button" class="action cancel" (click)="cancel()">Cancel</button>
          </div>
        }
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .frame {
        width: 100%;
        max-width: 375px;
        height: 720px;
        margin-inline: auto;
        border: 1px solid var(--border);
        border-radius: 1.75rem;
        overflow: hidden;
        position: relative;
        background: var(--background);
        display: flex;
        flex-direction: column;
      }

      .scrim {
        position: absolute;
        inset: 0;
        background: color-mix(in oklab, var(--foreground) 42%, transparent);
        z-index: 2;
      }

      .sheet {
        position: absolute;
        inset-inline: 0.75rem;
        bottom: 0.75rem;
        z-index: 3;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }

      .group {
        overflow: hidden;
        border-radius: var(--radius);
        background: var(--background);
        border: 1px solid var(--border);
      }

      .action {
        width: 100%;
        min-height: 3rem;
        border: 0;
        background: transparent;
        color: inherit;
        padding: 0.75rem 1rem;
        text-align: center;
      }

      .action + .action {
        border-top: 1px solid var(--border);
      }

      .destructive {
        color: var(--destructive);
      }

      .cancel {
        border-radius: var(--radius);
        background: var(--background);
        border: 1px solid var(--border);
        min-height: 3rem;
        font-weight: 600;
      }

      @media (prefers-reduced-motion: reduce) {
        .scrim,
        .sheet {
          transition: none;
        }
      }
    }
  `,
})
export class ActionSheetPage {
  protected readonly notes = notes;
  protected readonly open = signal(true);
  protected readonly status = signal("Choose an action for Launch checklist.");

  protected run(label: string) {
    this.status.set(`${label} selected.`);
    this.open.set(false);
  }

  protected cancel() {
    this.status.set("Canceled.");
    this.open.set(false);
  }
}
