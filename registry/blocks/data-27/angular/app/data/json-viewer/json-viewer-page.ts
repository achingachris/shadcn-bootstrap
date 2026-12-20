import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { LucideCheck, LucideChevronDown, LucideChevronRight, LucideCopy } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";

const payload = {
  id: "evt_01j9x7f3k9m2",
  type: "invoice.paid",
  created: "2026-05-02T12:40:18Z",
  data: {
    customer: {
      id: "cus_northwind",
      name: "Northwind Health",
      region: "eu-west-1",
    },
    amount_cents: 480000,
    currency: "USD",
    lines: ["Enterprise Annual (50 seats)", "Dedicated EU Residency"],
  },
};

const allPaths = ["root", "root.data", "root.data.customer", "root.data.lines"];

// The tree renders itself recursively: the #node template places itself, through ngTemplateOutlet, for each child.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-json-viewer-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, LucideCheck, LucideChevronDown, LucideChevronRight, LucideCopy, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 56rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p class="fg-3 small mb-1">Webhook payload</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">JSON viewer</h1>
        </div>
        <div class="d-flex flex-wrap gap-2">
          <button sbButton type="button" size="sm" variant="outline" (click)="openPaths.set(allPaths)">Expand all</button>
          <button sbButton type="button" size="sm" variant="outline" (click)="openPaths.set(['root'])">Collapse</button>
          <button sbButton type="button" size="sm" variant="outline" (click)="copyJson()">
            @if (copied()) {
              <svg lucideCheck [size]="13" aria-hidden="true"></svg>
            } @else {
              <svg lucideCopy [size]="13" aria-hidden="true"></svg>
            }
            {{ copied() ? "Copied" : "Copy JSON" }}
          </button>
        </div>
      </header>

      <div class="border p-4 bg-1" style="border-radius: var(--radius)">
        <ng-container *ngTemplateOutlet="node; context: { $implicit: payload, path: 'root' }" />
      </div>
    </main>

    <ng-template #node let-val let-path="path" let-label="label">
      @if (!isObject(val)) {
        <div class="py-1 font-monospace small">@if (label) {<span class="fg-3">"{{ label }}": </span>}<span class="fw-medium">{{ stringify(val) }}</span></div>
      } @else {
        <div class="font-monospace small">
          <button
            type="button"
            (click)="toggle(path)"
            [attr.aria-expanded]="isOpen(path)"
            class="border-0 bg-transparent p-0 py-1 d-inline-flex align-items-center gap-1 fg-body"
            style="cursor: pointer"
          >
            @if (isOpen(path)) {
              <svg lucideChevronDown [size]="13" aria-hidden="true"></svg>
            } @else {
              <svg lucideChevronRight [size]="13" aria-hidden="true"></svg>
            }
            @if (label) {<span class="fg-3">"{{ label }}": </span>}<span>{{ count(val) }}</span>
          </button>
          @if (isOpen(path)) {
            <div style="border-inline-start: 1px solid var(--border); padding-inline-start: 1rem; margin-inline-start: 0.4rem">
              @for (entry of entriesOf(val); track entry[0]) {
                <ng-container
                  *ngTemplateOutlet="node; context: { $implicit: entry[1], path: path + '.' + entry[0], label: isArray(val) ? undefined : entry[0] }"
                />
              }
            </div>
          }
        </div>
      }
    </ng-template>
  `,
})
export class JsonViewerPage {
  protected readonly payload = payload;
  protected readonly allPaths = allPaths;
  protected readonly openPaths = signal<string[]>(["root", "root.data", "root.data.customer"]);
  protected readonly copied = signal(false);

  protected toggle(path: string) {
    this.openPaths.update((prev) => (prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path]));
  }

  protected isOpen(path: string) {
    return this.openPaths().includes(path);
  }

  protected isObject(val: unknown): val is object {
    return typeof val === "object" && val !== null;
  }

  protected isArray(val: unknown) {
    return Array.isArray(val);
  }

  protected entriesOf(val: object): [string, unknown][] {
    return Array.isArray(val) ? val.map((v, i) => [String(i), v]) : Object.entries(val);
  }

  /** [n] for an array, {n} for an object: written here because Angular reads { and } in template text as block syntax. */
  protected count(val: object) {
    const n = this.entriesOf(val).length;
    return Array.isArray(val) ? `[${n}]` : `{${n}}`;
  }

  protected stringify(val: unknown) {
    return JSON.stringify(val);
  }

  protected copyJson() {
    navigator.clipboard?.writeText(JSON.stringify(payload, null, 2)).catch(() => {});
    this.copied.set(true);
  }
}
