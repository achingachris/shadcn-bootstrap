import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from "@angular/core";
import { LucideCopy, LucideDownload } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCodeBlockImports } from "@/components/ui/code-block";
import { SbTabsImports } from "@/components/ui/tabs";

const CODE = `<section class="hero">
  <h1>Northwind</h1>
  <p>Ship reviews without a seat.</p>
  <a class="btn btn-solid theme-primary" href="/start">Start free</a>
</section>`;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-artifact-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCopy, LucideDownload, SbBadge, SbButton, SbCodeBlockImports, SbTabsImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 52rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
        <div>
          <p class="small fg-3 mb-1">Artifact</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.04em">Landing hero snippet</h1>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span sbBadge variant="outline">HTML</span>
          <button sbButton type="button" size="sm" variant="outline">
            <svg lucideDownload [size]="14" aria-hidden="true"></svg>
            Export
          </button>
        </div>
      </header>

      <sb-tabs value="preview" class="d-flex flex-column gap-3">
        <sb-tabs-list aria-label="Artifact views">
          <button sbTabsTrigger value="preview">Preview</button>
          <button sbTabsTrigger value="code">Code</button>
        </sb-tabs-list>

        <sb-tabs-content value="preview">
          <div
            class="border p-7 d-flex flex-column align-items-start gap-3"
            style="
              border-radius: var(--radius);
              background: linear-gradient(160deg, color-mix(in oklch, var(--primary) 12%, var(--background)), var(--background));
              min-height: 18rem;
            "
          >
            <p class="small text-uppercase fg-3 mb-0" style="letter-spacing: 0.08em">Northwind</p>
            <h2 class="h1 mb-0" style="letter-spacing: -0.05em; max-width: 12ch">Ship reviews without a seat.</h2>
            <p class="fg-3 mb-0" style="max-width: 32ch">
              Preview of the generated hero. Styles use theme tokens so light and dark both hold.
            </p>
            <button sbButton type="button">Start free</button>
          </div>
        </sb-tabs-content>

        <sb-tabs-content value="code">
          <sb-code-block>
            <sb-code-block-header>
              <sb-code-block-title>hero.html</sb-code-block-title>
              <sb-code-block-actions>
                <button sbCodeBlockCopyButton [value]="code" aria-label="Copy code" (click)="copy()">
                  <svg lucideCopy [size]="14" aria-hidden="true"></svg>
                </button>
              </sb-code-block-actions>
            </sb-code-block-header>
            <pre sbCodeBlockContent [code]="code" lineNumbers></pre>
          </sb-code-block>
          @if (copied()) {
            <p class="small fg-3 mt-2 mb-0" role="status">Copied to clipboard.</p>
          }
        </sb-tabs-content>
      </sb-tabs>
    </main>
  `,
})
export class ArtifactPage {
  protected readonly code = CODE;
  protected readonly copied = signal(false);
  private copyTimer: number | null = null;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.copyTimer != null) window.clearTimeout(this.copyTimer);
    });
  }

  protected async copy() {
    try {
      await navigator.clipboard.writeText(CODE);
      this.copied.set(true);
      if (this.copyTimer != null) window.clearTimeout(this.copyTimer);
      this.copyTimer = window.setTimeout(() => this.copied.set(false), 1500);
    } catch {
      this.copied.set(false);
    }
  }
}
