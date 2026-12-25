import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideDynamicIcon, LucideInbox, LucideLayers, LucideMessageSquare, LucideSend } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

const folders = [
  { id: "inbox", label: "Inbox", count: 3, icon: LucideInbox },
  { id: "assigned", label: "Assigned", count: 2, icon: LucideLayers },
  { id: "mentions", label: "Mentions", count: 1, icon: LucideMessageSquare },
  { id: "sent", label: "Sent", count: 0, icon: LucideSend },
];

const threads = [
  { id: "t1", from: "Mei Lin", initials: "ML", subject: "Sign-off on Q3 pricing copy", preview: "Updated the annual discount line and removed the footnote.", time: "10:14", tag: "Review" },
  { id: "t2", from: "Samir Rahman", initials: "SR", subject: "Region selector for EU workspaces", preview: "Frankfurt cluster is live in staging. Ready for smoke test.", time: "09:42", tag: "Infra" },
  { id: "t3", from: "Elena Voss", initials: "EV", subject: "Friday note draft #19", preview: "Three shipped items ready to edit before 16:00.", time: "Yesterday", tag: "Editorial" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-multi-column-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, SbAvatarImports, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <div class="layout">
      <aside class="rail" aria-label="Folders">
        <p class="fw-semibold px-3 py-3 mb-0 border-bottom">Mailroom</p>
        <nav class="p-2 d-flex flex-column gap-1">
          @for (f of folders; track f.id) {
            <button
              type="button"
              (click)="folder.set(f.id)"
              class="btn btn-text btn-sm w-100 justify-content-between"
              [style.background]="folder() === f.id ? 'var(--background)' : null"
              [style.font-weight]="folder() === f.id ? 600 : null"
            >
              <span class="d-flex align-items-center gap-2">
                <svg [lucideIcon]="f.icon" [size]="14" aria-hidden="true"></svg>
                {{ f.label }}
              </span>
              @if (f.count > 0) {
                <span class="fg-3 small">{{ f.count }}</span>
              }
            </button>
          }
        </nav>
      </aside>

      <section class="list" aria-label="Thread list">
        <div class="px-3 py-3 border-bottom d-flex align-items-center justify-content-between">
          <span class="fw-medium text-capitalize">{{ folder() }}</span>
          <span class="fg-3 small">{{ threads.length }} threads</span>
        </div>
        <ul class="list-unstyled mb-0">
          @for (t of threads; track t.id) {
            <li class="border-bottom">
              <button
                type="button"
                (click)="selectedId.set(t.id)"
                class="w-100 text-start border-0 p-3 d-flex flex-column gap-1"
                style="color: var(--foreground); cursor: pointer"
                [style.background]="t.id === selectedId() ? 'var(--muted)' : 'transparent'"
              >
                <div class="d-flex align-items-center justify-content-between gap-2 w-100">
                  <span class="fw-medium small">{{ t.from }}</span>
                  <span class="fg-3" style="font-size: 0.75rem; font-variant-numeric: tabular-nums">{{ t.time }}</span>
                </div>
                <p class="mb-0 small fw-medium text-truncate">{{ t.subject }}</p>
                <p class="mb-0 fg-3 text-truncate" style="font-size: 0.8rem">{{ t.preview }}</p>
              </button>
            </li>
          }
        </ul>
      </section>

      <main class="p-5 d-flex flex-column gap-4 min-w-0">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3">
          <div class="d-flex align-items-center gap-3">
            <sb-avatar>
              <sb-avatar-fallback>{{ current().initials }}</sb-avatar-fallback>
            </sb-avatar>
            <div>
              <h1 class="h5 mb-0">{{ current().subject }}</h1>
              <p class="fg-3 small mb-0">{{ current().from }} · {{ current().time }}</p>
            </div>
          </div>
          <span sbBadge variant="outline">{{ current().tag }}</span>
        </div>

        <p class="mb-0" style="max-width: 40rem; line-height: 1.65">
          {{ current().preview }} Let me know if anything else needs an edit before we publish to the workspace.
        </p>

        <div class="d-flex gap-2 mt-auto border-top pt-3">
          <button sbButton type="button" size="sm">Approve</button>
          <button sbButton type="button" variant="outline" size="sm">Reply</button>
        </div>
      </main>
    </div>
  `,
  styles: `
    @layer custom {
      .layout {
        display: grid;
        grid-template-columns: 11.5rem 16rem minmax(0, 1fr);
        min-height: 100vh;
        background: var(--background);
      }

      .rail {
        background: var(--muted);
        border-inline-end: 1px solid var(--border);
      }

      .list {
        border-inline-end: 1px solid var(--border);
      }

      @media (max-width: 767.98px) {
        .layout {
          grid-template-columns: 1fr;
        }

        .rail,
        .list {
          border-inline-end: 0;
          border-bottom: 1px solid var(--border);
        }
      }
    }
  `,
})
export class MultiColumnPage {
  protected readonly folders = folders;
  protected readonly threads = threads;
  protected readonly folder = signal("inbox");
  protected readonly selectedId = signal("t1");
  protected readonly current = computed(() => threads.find((t) => t.id === this.selectedId()) ?? threads[0]!);
}
