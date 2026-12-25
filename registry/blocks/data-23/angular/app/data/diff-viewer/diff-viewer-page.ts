import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCodeBlockImports, type CodeBlockLineVariant } from "@/components/ui/code-block";
import { SbCol, SbRow } from "@/components/ui/grid";

type DiffLine = { type: "context" | "removed" | "added"; text: string };

const unifiedLines: DiffLine[] = [
  { type: "context", text: "export function rateLimit(req: Request) {" },
  { type: "removed", text: "-  const maxRequests = 60;" },
  { type: "added", text: "+  const maxRequests = req.plan === 'enterprise' ? 600 : 120;" },
  { type: "context", text: "  const windowMs = 60_000;" },
  { type: "removed", text: "-  return checkBucket(req.ip, maxRequests, windowMs);" },
  { type: "added", text: "+  return checkBucket(req.tenantId ?? req.ip, maxRequests, windowMs);" },
  { type: "context", text: "}" },
];

// The split view's two sides. They live here rather than in the template: Angular reads { and } in
// template text as block syntax.
const beforeLines: DiffLine[] = [
  { type: "context", text: "export function rateLimit(req: Request) {" },
  { type: "removed", text: "  const maxRequests = 60;" },
  { type: "context", text: "  const windowMs = 60_000;" },
  { type: "removed", text: "  return checkBucket(req.ip, maxRequests, windowMs);" },
  { type: "context", text: "}" },
];

const afterLines: DiffLine[] = [
  { type: "context", text: "export function rateLimit(req: Request) {" },
  { type: "added", text: "  const maxRequests = req.plan === 'enterprise' ? 600 : 120;" },
  { type: "context", text: "  const windowMs = 60_000;" },
  { type: "added", text: "  return checkBucket(req.tenantId ?? req.ip, maxRequests, windowMs);" },
  { type: "context", text: "}" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-diff-viewer-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbButton, SbCodeBlockImports, SbCol, SbRow],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 70rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1 font-monospace">src/middleware/rate-limit.ts</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Diff viewer</h1>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span sbBadge variant="outline">+2</span>
          <span sbBadge variant="outline">-2</span>
          <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)">
            <button sbButton type="button" size="sm" [variant]="mode() === 'unified' ? 'default' : 'ghost'" (click)="mode.set('unified')">
              Unified
            </button>
            <button sbButton type="button" size="sm" [variant]="mode() === 'split' ? 'default' : 'ghost'" (click)="mode.set('split')">
              Split
            </button>
          </div>
        </div>
      </header>

      @if (mode() === "unified") {
        <sb-code-block>
          <sb-code-block-header>
            <sb-code-block-title>src/middleware/rate-limit.ts</sb-code-block-title>
          </sb-code-block-header>
          <pre sbCodeBlockContent lineNumbers>@for (line of unifiedLines; track $index) {<span sbCodeBlockLine [variant]="variantOf(line)">{{ line.text }}</span>}</pre>
        </sb-code-block>
      } @else {
        <div sbRow class="g-3">
          <div sbCol [md]="6">
            <sb-code-block>
              <sb-code-block-header>
                <sb-code-block-title>Before (main)</sb-code-block-title>
              </sb-code-block-header>
              <pre sbCodeBlockContent lineNumbers>@for (line of beforeLines; track $index) {<span sbCodeBlockLine [variant]="variantOf(line)">{{ line.text }}</span>}</pre>
            </sb-code-block>
          </div>
          <div sbCol [md]="6">
            <sb-code-block>
              <sb-code-block-header>
                <sb-code-block-title>After (feat/tenant-limits)</sb-code-block-title>
              </sb-code-block-header>
              <pre sbCodeBlockContent lineNumbers>@for (line of afterLines; track $index) {<span sbCodeBlockLine [variant]="variantOf(line)">{{ line.text }}</span>}</pre>
            </sb-code-block>
          </div>
        </div>
      }
    </main>
  `,
})
export class DiffViewerPage {
  protected readonly unifiedLines = unifiedLines;
  protected readonly beforeLines = beforeLines;
  protected readonly afterLines = afterLines;
  protected readonly mode = signal<"unified" | "split">("unified");

  /** Context lines are plain lines, as React's CodeBlockLine without a variant. */
  protected variantOf(line: DiffLine): CodeBlockLineVariant {
    return line.type === "context" ? "default" : line.type;
  }
}
