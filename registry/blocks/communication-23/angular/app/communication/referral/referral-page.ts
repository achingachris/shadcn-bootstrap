import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck, LucideCopy, LucideGift } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbProgress } from "@/components/ui/progress";
import { SbSeparator } from "@/components/ui/separator";

const rewards = [
  { at: 1, label: "1 month Pro for you" },
  { at: 3, label: "Custom theme pack" },
  { at: 5, label: "Team plan discount" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-referral-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideCopy, LucideGift, SbButton, SbCardImports, SbProgress, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 36rem">
      <sb-card>
        <sb-card-header>
          <div class="d-flex align-items-center gap-2 mb-2">
            <svg lucideGift [size]="18" aria-hidden="true"></svg>
            <sb-card-description class="mb-0">Referral program</sb-card-description>
          </div>
          <sb-card-title class="h3 mb-0" style="letter-spacing: -0.03em">Invite friends, unlock rewards</sb-card-title>
        </sb-card-header>
        <sb-card-content class="d-flex flex-column gap-4">
          <div>
            <div class="d-flex justify-content-between gap-2 mb-2">
              <span class="fw-medium">{{ invited }} of {{ goal }} invites</span>
              <span class="fg-3 small">{{ pct }}%</span>
            </div>
            <sb-progress [value]="pct" aria-label="Referral progress" />
          </div>

          <div class="d-flex gap-2">
            <input readonly [value]="link" aria-label="Referral link" class="form-control" />
            <button sbButton type="button" variant="outline" (click)="copy()">
              @if (copied()) {
                <svg lucideCheck [size]="14"></svg>
              } @else {
                <svg lucideCopy [size]="14"></svg>
              }
              {{ copied() ? "Copied" : "Copy" }}
            </button>
          </div>

          <sb-separator />

          <ol class="list-unstyled mb-0 d-flex flex-column gap-3">
            @for (r of rewards; track r.at) {
              <li class="d-flex align-items-center justify-content-between gap-3">
                <div>
                  <p class="mb-0 fw-medium">{{ r.label }}</p>
                  <p class="mb-0 fg-3 small">At {{ r.at }} successful invite{{ r.at === 1 ? "" : "s" }}</p>
                </div>
                <span [class]="invited >= r.at ? 'fw-medium' : 'fg-3'" [attr.aria-label]="invited >= r.at ? 'Unlocked' : 'Locked'">
                  {{ invited >= r.at ? "Unlocked" : "Locked" }}
                </span>
              </li>
            }
          </ol>
        </sb-card-content>
      </sb-card>
    </main>
  `,
})
export class ReferralPage {
  protected readonly rewards = rewards;
  protected readonly invited = 3;
  protected readonly goal = 5;
  protected readonly link = "https://example.com/r/ya-northwind";
  protected readonly copied = signal(false);
  protected readonly pct = Math.round((this.invited / this.goal) * 100);

  protected async copy() {
    try {
      await navigator.clipboard.writeText(this.link);
    } catch {
      // demo
    }
    this.copied.set(true);
    window.setTimeout(() => this.copied.set(false), 1500);
  }
}
