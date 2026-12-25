import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideDownload, LucideTrash2, LucideUpload } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbImage } from "@/components/ui/image";

interface Asset {
  id: string;
  name: string;
  type: string;
  size: string;
  updated: string;
}

const assets: Asset[] = [
  { id: "m1", name: "hero-light.svg", type: "SVG", size: "18 KB", updated: "Today" },
  { id: "m2", name: "hero-dark.svg", type: "SVG", size: "18 KB", updated: "Today" },
  { id: "m3", name: "og-card.png", type: "PNG", size: "240 KB", updated: "Yesterday" },
  { id: "m4", name: "placeholder.svg", type: "SVG", size: "4 KB", updated: "Mon" },
  { id: "m5", name: "avatar-amara.jpg", type: "JPG", size: "96 KB", updated: "Mon" },
  { id: "m6", name: "pipeline-diagram.png", type: "PNG", size: "312 KB", updated: "Sun" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-media-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDownload, LucideTrash2, LucideUpload, SbBadge, SbButton, SbCheckbox, SbRow, SbCol, SbImage],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 78rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Assets</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Media library</h1>
        </div>
        <div class="d-flex flex-wrap gap-2">
          <button sbButton type="button" size="sm" variant="outline" [disabled]="selected().length === 0">
            <svg lucideDownload [size]="14" aria-hidden="true"></svg>
            Download
          </button>
          <button sbButton type="button" size="sm" variant="outline" [disabled]="selected().length === 0">
            <svg lucideTrash2 [size]="14" aria-hidden="true"></svg>
            Delete
          </button>
          <button sbButton type="button" size="sm">
            <svg lucideUpload [size]="14" aria-hidden="true"></svg>
            Upload
          </button>
        </div>
      </header>

      <div sbRow class="g-4">
        <div sbCol [lg]="8">
          <div class="d-flex align-items-center justify-content-between mb-3">
            <p class="fg-3 small mb-0">{{ selected().length }} selected</p>
            <button sbButton type="button" size="sm" variant="ghost" (click)="toggleAll()">
              {{ selected().length === assets.length ? "Clear" : "Select all" }}
            </button>
          </div>
          <div sbRow class="g-3">
            @for (asset of assets; track asset.id) {
              <div sbCol [sm]="6" [md]="4">
                <article
                  class="border p-3 h-100 d-flex flex-column gap-3"
                  [class.bg-1]="focusId() === asset.id"
                  style="border-radius: var(--radius)"
                  [style.border-color]="isSelected(asset.id) ? 'var(--foreground)' : null"
                >
                  <div class="d-flex align-items-start justify-content-between gap-2">
                    <input
                      type="checkbox"
                      sbCheckbox
                      [checked]="isSelected(asset.id)"
                      [attr.aria-label]="'Select ' + asset.name"
                      (change)="onToggle(asset.id, $event)"
                    />
                    <span sbBadge variant="outline">{{ asset.type }}</span>
                  </div>
                  <button
                    type="button"
                    class="border-0 bg-transparent p-0 text-start"
                    style="cursor: pointer"
                    (click)="focusId.set(asset.id)"
                  >
                    <div
                      class="bg-body border mb-2 d-flex align-items-center justify-content-center"
                      style="aspect-ratio: 4 / 3; border-radius: calc(var(--radius) * 0.75)"
                    >
                      <img sbImage src="/placeholder.svg" alt="" width="48" height="48" />
                    </div>
                    <p class="small fw-medium mb-0 text-truncate">{{ asset.name }}</p>
                    <p class="fg-3 mb-0" style="font-size: 0.75rem">{{ asset.size }}</p>
                  </button>
                </article>
              </div>
            }
          </div>
        </div>

        <div sbCol [lg]="4">
          <aside class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
            <h2 class="h6 mb-0">Details</h2>
            <div
              class="bg-1 border d-flex align-items-center justify-content-center"
              style="aspect-ratio: 4 / 3; border-radius: var(--radius)"
            >
              <img sbImage src="/placeholder.svg" alt="" width="72" height="72" />
            </div>
            <div>
              <p class="fw-medium mb-1">{{ focused().name }}</p>
              <p class="fg-3 small mb-0">{{ focused().type }} · {{ focused().size }} · Updated {{ focused().updated }}</p>
            </div>
            <dl class="row small mb-0 g-2">
              <dt class="col-4 fg-3">Path</dt>
              <dd class="col-8 mb-0 font-monospace">/media/{{ focused().name }}</dd>
              <dt class="col-4 fg-3">Used in</dt>
              <dd class="col-8 mb-0">3 pages</dd>
            </dl>
          </aside>
        </div>
      </div>
    </main>
  `,
})
export class MediaPage {
  protected readonly assets = assets;
  protected readonly selected = signal<string[]>(["m1"]);
  protected readonly focusId = signal("m1");
  protected readonly focused = computed(() => assets.find((asset) => asset.id === this.focusId()) ?? assets[0]);

  protected isSelected(id: string) {
    return this.selected().includes(id);
  }

  protected onToggle(id: string, event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.selected.update((prev) => (checked ? [...prev, id] : prev.filter((item) => item !== id)));
  }

  protected toggleAll() {
    this.selected.set(this.selected().length === assets.length ? [] : assets.map((a) => a.id));
  }
}
