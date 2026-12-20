import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

const milestones = [
  { name: "Bootstrap 6 token bridge", owner: "Design Systems", start: 0, span: 3, status: "Done" },
  { name: "App Shell & Dashboard blocks", owner: "Core UI", start: 2, span: 4, status: "In progress" },
  { name: "Vue 3 & Angular 20 CLI", owner: "Tooling", start: 4, span: 4, status: "In progress" },
  { name: "Enterprise audit exports", owner: "Security", start: 6, span: 3, status: "Planned" },
  { name: "v1.0 stable release", owner: "Release", start: 9, span: 3, status: "Planned" },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-gantt-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">2026 Delivery plan</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Gantt roadmap</h1>
        </div>
        <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)" role="group" aria-label="Timeframe zoom">
          <button sbButton type="button" size="sm" [variant]="half() === 'full' ? 'default' : 'ghost'" (click)="half.set('full')">Full year</button>
          <button sbButton type="button" size="sm" [variant]="half() === 'h1' ? 'default' : 'ghost'" (click)="half.set('h1')">H1</button>
          <button sbButton type="button" size="sm" [variant]="half() === 'h2' ? 'default' : 'ghost'" (click)="half.set('h2')">H2</button>
        </div>
      </header>

      <div class="border overflow-x-auto" style="border-radius: var(--radius)">
        <div style="min-width: 46rem">
          <div class="d-flex border-bottom bg-1 small fg-3 fw-medium">
            <div class="p-3 border-end" style="width: 16rem; flex-shrink: 0">Initiative</div>
            <div class="flex-fill" style="display: grid" [style.grid-template-columns]="'repeat(' + colCount() + ', 1fr)'">
              @for (month of visibleMonths(); track month) {
                <div class="p-3 text-center border-end font-monospace">{{ month }}</div>
              }
            </div>
          </div>

          @for (row of rows(); track row.item.name) {
            <div class="d-flex border-bottom align-items-center">
              <div class="p-3 border-end" style="width: 16rem; flex-shrink: 0">
                <span class="fw-medium small d-block">{{ row.item.name }}</span>
                <span class="fg-3" style="font-size: 0.75rem">{{ row.item.owner }}</span>
              </div>
              <div class="flex-fill position-relative px-2" style="height: 3.25rem">
                @if (row.visible) {
                  <div class="position-absolute d-flex align-items-center justify-content-between px-2 small" [style]="row.style">
                    <span class="text-truncate fw-medium" style="font-size: 0.75rem">{{ row.item.status }}</span>
                  </div>
                } @else {
                  <span class="fg-3 small d-flex align-items-center h-100">Outside window</span>
                }
              </div>
            </div>
          }
        </div>
      </div>

      <footer class="d-flex flex-wrap gap-2 small">
        <span sbBadge variant="secondary">Done</span>
        <span sbBadge variant="default">In progress</span>
        <span sbBadge variant="outline">Planned</span>
      </footer>
    </main>
  `,
})
export class GanttPage {
  protected readonly half = signal<"full" | "h1" | "h2">("full");
  protected readonly startCol = computed(() => (this.half() === "h2" ? 6 : 0));
  protected readonly colCount = computed(() => (this.half() === "full" ? 12 : 6));
  protected readonly visibleMonths = computed(() => months.slice(this.startCol(), this.startCol() + this.colCount()));

  protected readonly rows = computed(() => {
    const startCol = this.startCol();
    const colCount = this.colCount();
    return milestones.map((item) => {
      const barStart = Math.max(item.start, startCol);
      const barEnd = Math.min(item.start + item.span, startCol + colCount);
      const leftPct = ((barStart - startCol) / colCount) * 100;
      const widthPct = ((barEnd - barStart) / colCount) * 100;
      return {
        item,
        visible: barEnd > barStart,
        style: {
          top: "0.75rem",
          height: "1.75rem",
          "inset-inline-start": `${leftPct}%`,
          width: `${widthPct}%`,
          "border-radius": "var(--radius)",
          background:
            item.status === "Done" ? "var(--chart-2)" : item.status === "In progress" ? "var(--foreground)" : "var(--muted)",
          color: item.status === "Planned" ? "var(--foreground)" : "var(--background)",
        },
      };
    });
  });
}
