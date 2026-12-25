import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideColumns3, LucidePlay } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbResizableImports } from "@/components/ui/resizable";

const presets = [
  { label: "Balanced 50 / 50", left: 50, top: 65 },
  { label: "Focus code 68 / 32", left: 68, top: 75 },
  { label: "Wide preview 35 / 65", left: 35, top: 60 },
];

const query = `select workspace_id,
       count(*) as briefs_shipped,
       avg(review_hours) as median_hours
from project_reviews
where shipped_at >= now() - interval '30 days'
group by 1
order by 2 desc;`;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-split-pane-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideColumns3, LucidePlay, SbBadge, SbButton, SbResizableImports],
  host: { class: "d-contents" },
  template: `
    <div class="min-vh-100 d-flex flex-column p-4 md:p-6 gap-3 bg-body">
      <header class="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div class="d-flex align-items-center gap-2">
          <svg lucideColumns3 [size]="16" aria-hidden="true"></svg>
          <h1 class="h5 mb-0">Split workspace</h1>
          <span sbBadge variant="outline">{{ preset().label }}</span>
        </div>
        <div class="d-flex flex-wrap gap-2">
          @for (item of presets; track item.label; let index = $index) {
            <button
              sbButton
              type="button"
              size="sm"
              [variant]="presetIndex() === index ? 'default' : 'outline'"
              (click)="presetIndex.set(index)"
            >
              {{ item.label }}
            </button>
          }
        </div>
      </header>

      <div class="flex-grow-1 border overflow-hidden" style="min-height: 30rem; border-radius: calc(var(--radius) + 4px)">
        <sb-resizable-panel-group direction="horizontal" class="h-100">
          <sb-resizable-panel [style.--sb-resizable-panel-size]="preset().left + '%'" class="p-4 d-flex flex-column gap-3">
            <div class="d-flex align-items-center justify-content-between border-bottom pb-2">
              <span class="font-monospace small fw-medium">schema.sql</span>
              <button sbButton type="button" size="sm" variant="ghost">
                <svg lucidePlay [size]="13" aria-hidden="true"></svg>
                Run
              </button>
            </div>
            <pre class="mb-0 small font-monospace fg-2" style="white-space: pre-wrap">{{ query }}</pre>
          </sb-resizable-panel>

          <sb-resizable-handle withHandle />

          <sb-resizable-panel [style.--sb-resizable-panel-size]="100 - preset().left + '%'">
            <sb-resizable-panel-group direction="vertical" class="h-100">
              <sb-resizable-panel [style.--sb-resizable-panel-size]="preset().top + '%'" class="p-4 d-flex flex-column gap-2">
                <span class="fg-3 small fw-medium">Preview output</span>
                <div class="d-flex flex-column gap-2 small font-monospace">
                  <div class="d-flex justify-content-between border-bottom pb-2">
                    <span>northwind</span>
                    <span>42 briefs · 4.2h</span>
                  </div>
                  <div class="d-flex justify-content-between border-bottom pb-2">
                    <span>lumen</span>
                    <span>29 briefs · 3.8h</span>
                  </div>
                  <div class="d-flex justify-content-between">
                    <span>harbor</span>
                    <span>18 briefs · 5.1h</span>
                  </div>
                </div>
              </sb-resizable-panel>

              <sb-resizable-handle withHandle />

              <sb-resizable-panel [style.--sb-resizable-panel-size]="100 - preset().top + '%'" class="p-4 bg-1">
                <p class="fg-3 small mb-1 fw-medium">Console</p>
                <p class="mb-0 small font-monospace">Query completed in 18ms · 3 rows returned.</p>
              </sb-resizable-panel>
            </sb-resizable-panel-group>
          </sb-resizable-panel>
        </sb-resizable-panel-group>
      </div>
    </div>
  `,
})
export class SplitPanePage {
  protected readonly presets = presets;
  protected readonly query = query;
  protected readonly presetIndex = signal(0);
  protected readonly preset = computed(() => presets[this.presetIndex()]!);
}
