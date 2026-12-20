import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideCoins, LucideLayers3 } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbProgress } from "@/components/ui/progress";
import { SbSeparator } from "@/components/ui/separator";

const WINDOW = 128_000;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-usage-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCoins, LucideLayers3, SbBadge, SbButton, SbCardImports, SbProgress, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 40rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
        <div>
          <p class="small fg-3 mb-1">Session meter</p>
          <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Tokens and cost</h1>
          <p class="fg-3 mb-0">Context window for Flash 4 · {{ contextWindow.toLocaleString() }} tokens</p>
        </div>
        <span sbBadge variant="outline">{{ tone() }}</span>
      </header>

      <sb-card>
        <sb-card-header>
          <sb-card-title>Context used</sb-card-title>
          <sb-card-description>
            <span style="font-variant-numeric: tabular-nums">{{ used().toLocaleString() }} / {{ contextWindow.toLocaleString() }}</span>
          </sb-card-description>
        </sb-card-header>
        <sb-card-content class="d-flex flex-column gap-4">
          <div>
            <sb-progress [value]="percent()" aria-label="Context window usage" class="mb-2" />
            <p class="small fg-3 mb-0" style="font-variant-numeric: tabular-nums">
              {{ percent() }}% of the window · {{ (contextWindow - used()).toLocaleString() }} remaining
            </p>
          </div>

          <sb-separator />

          <div class="d-flex flex-column gap-3">
            <div class="d-flex align-items-center justify-content-between gap-3">
              <div class="d-flex align-items-center gap-2">
                <svg lucideLayers3 [size]="16" aria-hidden="true" class="fg-3"></svg>
                <div>
                  <p class="mb-0 fw-medium">Prompt</p>
                  <p class="small fg-3 mb-0">System, history, attachments</p>
                </div>
              </div>
              <p class="mb-0 fw-medium" style="font-variant-numeric: tabular-nums">
                {{ promptTokens().toLocaleString() }}
              </p>
            </div>
            <div class="d-flex align-items-center justify-content-between gap-3">
              <div class="d-flex align-items-center gap-2">
                <svg lucideLayers3 [size]="16" aria-hidden="true" class="fg-3"></svg>
                <div>
                  <p class="mb-0 fw-medium">Completion</p>
                  <p class="small fg-3 mb-0">This turn's reply</p>
                </div>
              </div>
              <p class="mb-0 fw-medium" style="font-variant-numeric: tabular-nums">
                {{ completionTokens().toLocaleString() }}
              </p>
            </div>
            <div class="d-flex align-items-center justify-content-between gap-3">
              <div class="d-flex align-items-center gap-2">
                <svg lucideCoins [size]="16" aria-hidden="true" class="fg-3"></svg>
                <div>
                  <p class="mb-0 fw-medium">Estimated cost</p>
                  <p class="small fg-3 mb-0">Sample rates for the demo</p>
                </div>
              </div>
              <p class="mb-0 fw-medium" style="font-variant-numeric: tabular-nums">\${{ cost().toFixed(4) }}</p>
            </div>
          </div>

          <div class="d-flex flex-wrap gap-2">
            <button sbButton type="button" size="sm" variant="outline" (click)="simulate()">Simulate next turn</button>
            <button sbButton type="button" size="sm" variant="ghost" (click)="reset()">Reset</button>
          </div>
        </sb-card-content>
      </sb-card>
    </main>
  `,
})
export class UsagePage {
  protected readonly contextWindow = WINDOW;
  protected readonly promptTokens = signal(18_400);
  protected readonly completionTokens = signal(2_650);

  protected readonly used = computed(() => this.promptTokens() + this.completionTokens());
  protected readonly percent = computed(() => Math.min(100, Math.round((this.used() / WINDOW) * 100)));
  protected readonly cost = computed(() => {
    const input = (this.promptTokens() / 1_000_000) * 2.5;
    const output = (this.completionTokens() / 1_000_000) * 10;
    return input + output;
  });
  protected readonly tone = computed(() => {
    const percent = this.percent();
    return percent >= 85 ? "Near limit" : percent >= 60 ? "Healthy headroom" : "Plenty of room";
  });

  protected simulate() {
    this.promptTokens.update((value) => value + 4_000);
    this.completionTokens.update((value) => value + 800);
  }

  protected reset() {
    this.promptTokens.set(18_400);
    this.completionTokens.set(2_650);
  }
}
