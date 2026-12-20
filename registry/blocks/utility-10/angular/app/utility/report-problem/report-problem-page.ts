import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCamera } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbFieldImports } from "@/components/ui/field";
import { SbTextarea } from "@/components/ui/textarea";

const diagnostics = `app: northwind-web@0.0.6
browser: Safari 19.1
os: macOS 15.3
viewport: 1280x800
locale: en-KE
session: 8f2c1a
lastRoute: /billing/invoices
errors: 1 (TypeError: Cannot read properties of undefined)`;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-report-problem-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCamera, SbBadge, SbButton, SbCheckbox, SbFieldImports, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 42rem">
      <header class="mb-5 border-bottom pb-4">
        <p class="fg-3 small mb-1">Diagnostics</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Report a problem</h1>
        <p class="fg-3 mb-0">Attach a screenshot and optional environment details.</p>
      </header>

      @if (sent()) {
        <div class="border rounded-4 p-4">
          <h2 class="h4 mb-2">Report filed</h2>
          <p class="fg-3 mb-3">
            Thanks. Engineering received the screenshot{{ includeDiagnostics() ? " and diagnostics" : "" }}.
          </p>
          <button sbButton type="button" variant="outline" (click)="sent.set(false)">File another report</button>
        </div>
      } @else {
        <form class="d-flex flex-column gap-4" (submit)="$event.preventDefault(); sent.set(true)">
          <div>
            <div class="d-flex align-items-center justify-content-between gap-2 mb-2">
              <p class="fw-medium mb-0">Screenshot</p>
              <span sbBadge variant="secondary">Auto-captured</span>
            </div>
            <div class="shot" role="img" aria-label="Screenshot of the billing invoices page">
              <span class="d-inline-flex align-items-center gap-2 small fg-3">
                <svg lucideCamera [size]="16" aria-hidden="true"></svg>
                billing / invoices
              </span>
            </div>
          </div>

          <sb-field>
            <label sbFieldLabel for="problem-note">What went wrong?</label>
            <textarea sbTextarea id="problem-note" rows="4" required placeholder="Describe the unexpected behavior"></textarea>
            <sb-field-description>Avoid passwords or personal data in the note.</sb-field-description>
          </sb-field>

          <label class="d-flex align-items-start gap-3 border rounded-4 p-3">
            <input
              #includeDiagnosticsField
              type="checkbox"
              sbCheckbox
              class="mt-1"
              [checked]="includeDiagnostics()"
              (change)="includeDiagnostics.set(includeDiagnosticsField.checked)"
            />
            <span>
              <span class="d-block fw-medium">Include diagnostics</span>
              <span class="fg-3 small d-block">Browser, route, and the last client error. No account secrets.</span>
            </span>
          </label>

          @if (includeDiagnostics()) {
            <pre class="diagnostics mb-0" aria-label="Diagnostics preview">{{ diagnostics }}</pre>
          }

          <button sbButton type="submit" class="align-self-start">Send report</button>
        </form>
      }
    </main>
  `,
  styles: `
    @layer custom {
      .shot {
        border: 1px solid var(--border);
        border-radius: var(--radius);
        overflow: hidden;
        background:
          linear-gradient(135deg, color-mix(in oklab, var(--primary) 14%, transparent), transparent 55%),
          var(--muted);
        aspect-ratio: 16 / 10;
        display: grid;
        place-items: center;
      }

      .diagnostics {
        font-family: var(--font-mono, ui-monospace, monospace);
        font-size: 0.75rem;
        line-height: 1.5;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: color-mix(in oklab, var(--muted) 70%, var(--background));
        padding: 0.875rem 1rem;
        white-space: pre-wrap;
      }
    }
  `,
})
export class ReportProblemPage {
  protected readonly diagnostics = diagnostics;
  protected readonly includeDiagnostics = signal(true);
  protected readonly sent = signal(false);
}
