import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck, LucideCopy, LucideLink2, LucideQrCode } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbInputGroupImports } from "@/components/ui/input-group";

const link = "https://pay.acme.test/r/k7m2pq";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-requests-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideCheck,
    LucideCopy,
    LucideLink2,
    LucideQrCode,
    SbBadge,
    SbButton,
    SbCardImports,
    SbFieldImports,
    SbInput,
    SbInputGroupImports,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header>
        <p class="fg-3 small mb-1">Requests</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Ask for payment</h1>
      </header>

      <sb-card>
        <sb-card-header>
          <div class="d-flex align-items-start justify-content-between gap-3">
            <div>
              <sb-card-title>Shareable link</sb-card-title>
              <sb-card-description>Anyone with the link can pay this amount.</sb-card-description>
            </div>
            <span
              sbBadge
              variant="outline"
              [class.theme-success]="status() === 'paid'"
              [class.theme-warning]="status() === 'viewed'"
            >
              {{ status() === "open" ? "Open" : status() === "viewed" ? "Viewed" : "Paid" }}
            </span>
          </div>
        </sb-card-header>
        <sb-card-content class="d-flex flex-column gap-4">
          <sb-field>
            <label sbFieldLabel for="request-amount">Amount (USD)</label>
            <input
              sbInput
              id="request-amount"
              inputmode="decimal"
              [value]="amount()"
              (input)="amount.set(valueOf($event))"
            />
          </sb-field>
          <sb-field>
            <label sbFieldLabel for="request-memo">Memo</label>
            <input sbInput id="request-memo" [value]="memo()" (input)="memo.set(valueOf($event))" />
          </sb-field>
          <sb-field>
            <label sbFieldLabel for="request-link">Link</label>
            <sb-input-group>
              <sb-input-group-addon>
                <svg lucideLink2 [size]="15" aria-hidden="true"></svg>
              </sb-input-group-addon>
              <input sbInput id="request-link" readonly [value]="link" class="font-monospace small" />
              <sb-input-group-addon align="inline-end">
                <button sbButton type="button" variant="ghost" size="sm" aria-label="Copy link" (click)="copy()">
                  @if (copied()) {
                    <svg lucideCheck [size]="14" aria-hidden="true"></svg>
                  } @else {
                    <svg lucideCopy [size]="14" aria-hidden="true"></svg>
                  }
                  {{ copied() ? "Copied" : "Copy" }}
                </button>
              </sb-input-group-addon>
            </sb-input-group>
          </sb-field>
        </sb-card-content>
        <sb-card-footer class="d-flex flex-wrap gap-2">
          <button sbButton type="button" class="flex-grow-1">
            <svg lucideQrCode [size]="15" aria-hidden="true"></svg>
            Show QR
          </button>
          <button sbButton type="button" variant="outline" class="flex-grow-1" (click)="advance()">Advance status</button>
        </sb-card-footer>
      </sb-card>

      <p class="fg-3 small mb-0">
        Demo control: Advance status cycles Open, Viewed, and Paid so you can preview each state.
      </p>
    </main>
  `,
})
export class RequestsPage {
  protected readonly link = link;
  protected readonly amount = signal("120.00");
  protected readonly memo = signal("Invoice March workshop");
  protected readonly status = signal<"open" | "viewed" | "paid">("open");
  protected readonly copied = signal(false);

  protected async copy() {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      // Demo only: clipboard may be blocked in the iframe.
    }
    this.copied.set(true);
    window.setTimeout(() => this.copied.set(false), 1600);
  }

  protected advance() {
    this.status.update((s) => (s === "open" ? "viewed" : s === "viewed" ? "paid" : "open"));
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
