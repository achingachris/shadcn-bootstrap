import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideRotateCcw } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";

const revisions = [
  { id: "v14", time: "Today, 14:02", author: "Amara Osei", summary: "Tightened webhook retry backoff to exponential 5m cap.", current: true, changes: ["Updated retry schedule", "Added dead-letter alert"] },
  { id: "v13", time: "Yesterday, 18:15", author: "Noah Kim", summary: "Added EU regional endpoint documentation.", current: false, changes: ["Documented eu-west base URL", "Fixed curl example headers"] },
  { id: "v12", time: "Apr 29, 11:40", author: "Priya Nair", summary: "Bumped API version header to 2026-04-01.", current: false, changes: ["Updated default header", "Deprecated v1 pagination cursor"] },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-version-history-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideRotateCcw, SbBadge, SbButton, SbCol, SbRow],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 66rem">
      <header>
        <p class="fg-3 small mb-1">API Policy Document</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Version history</h1>
      </header>

      <div sbRow class="g-4">
        <div sbCol [md]="5">
          <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
            @for (rev of revisions; track rev.id; let idx = $index) {
              <li [class.border-top]="idx > 0">
                <button
                  type="button"
                  (click)="select(rev.id)"
                  class="w-100 text-start border-0 p-3 d-flex flex-column gap-1"
                  [class.bg-1]="selectedId() === rev.id"
                  [class.bg-transparent]="selectedId() !== rev.id"
                  style="cursor: pointer"
                >
                  <div class="d-flex align-items-center justify-content-between gap-2">
                    <span class="font-monospace small fw-semibold">{{ rev.id }}</span>
                    @if (rev.current) {
                      <span sbBadge variant="secondary">Current</span>
                    } @else {
                      <span class="fg-3 small">{{ rev.time }}</span>
                    }
                  </div>
                  <span class="small fw-medium">{{ rev.author }}</span>
                  <span class="fg-3 small text-truncate">{{ rev.summary }}</span>
                </button>
              </li>
            }
          </ul>
        </div>

        <div sbCol [md]="7">
          <section class="border p-4 h-100 d-flex flex-column justify-content-between gap-4" style="border-radius: var(--radius)">
            <div>
              <div class="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                <h2 class="h5 font-monospace mb-0">Revision {{ selected().id }}</h2>
                <span class="fg-3 small">{{ selected().time }}</span>
              </div>
              <p class="small mb-3">{{ selected().summary }}</p>
              <p class="fg-3 small fw-medium mb-2">Changes in this revision</p>
              <ul class="small fg-3 mb-0 ps-3">
                @for (c of selected().changes; track c) {
                  <li>{{ c }}</li>
                }
              </ul>
            </div>

            <div class="d-flex align-items-center justify-content-between border-top pt-3">
              <span class="fg-3 small" aria-live="polite">
                {{ restored() ? "Restored " + restored() + " as a new draft." : "Authored by " + selected().author }}
              </span>
              <button sbButton type="button" size="sm" variant="outline" [disabled]="selected().current" (click)="restored.set(selected().id)">
                <svg lucideRotateCcw [size]="13" aria-hidden="true"></svg>
                Restore {{ selected().id }}
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  `,
})
export class VersionHistoryPage {
  protected readonly revisions = revisions;
  protected readonly selectedId = signal("v13");
  protected readonly restored = signal<string | null>(null);
  protected readonly selected = computed(() => revisions.find((r) => r.id === this.selectedId()) ?? revisions[0]);

  protected select(id: string) {
    this.selectedId.set(id);
    this.restored.set(null);
  }
}
