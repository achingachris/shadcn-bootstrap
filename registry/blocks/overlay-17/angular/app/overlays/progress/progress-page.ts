import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbProgress } from "@/components/ui/progress";
import { SbStepperImports } from "@/components/ui/stepper";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-progress-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCardImports, SbRow, SbCol, SbProgress, SbStepperImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 52rem">
        <p class="fg-3 small mb-2">Imports · Progress</p>
        <h1 class="h3 mb-6" style="letter-spacing: -0.03em">Bring data in</h1>

        <div sbRow [gutter]="4">
          <div sbCol [span]="12" [md]="6">
            <sb-card class="h-100">
              <sb-card-header>
                <sb-card-title>Upload bar</sb-card-title>
                <sb-card-description>customers.csv · determinate progress</sb-card-description>
              </sb-card-header>
              <sb-card-content class="d-flex flex-column gap-3">
                <div class="d-flex justify-content-between small">
                  <span>Uploading</span>
                  <span style="font-variant-numeric: tabular-nums">{{ bar() }}%</span>
                </div>
                <sb-progress [value]="bar()" aria-label="Upload progress" />
              </sb-card-content>
            </sb-card>
          </div>
          <div sbCol [span]="12" [md]="6">
            <sb-card class="h-100">
              <sb-card-header>
                <sb-card-title>Sync circle</sb-card-title>
                <sb-card-description>Mirror job across regions</sb-card-description>
              </sb-card-header>
              <sb-card-content class="d-flex align-items-center gap-4">
                <div
                  class="circle"
                  [style.--_value]="circle()"
                  role="progressbar"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  [attr.aria-valuenow]="circle()"
                  aria-label="Sync progress"
                >
                  <div class="circleInner">{{ circle() }}%</div>
                </div>
                <p class="fg-3 small mb-0">Circle uses a conic fill so light and dark both stay crisp.</p>
              </sb-card-content>
            </sb-card>
          </div>
          <div sbCol [span]="12">
            <div class="border rounded-3 p-4">
              <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                <div>
                  <p class="mb-1 fw-medium">Setup steps</p>
                  <p class="fg-3 small mb-0">Move the active step without leaving the page.</p>
                </div>
                <div class="d-flex gap-2">
                  <button sbButton size="sm" variant="outline" [disabled]="step() <= 1" (click)="step.set(step() - 1)">
                    Back
                  </button>
                  <button sbButton size="sm" [disabled]="step() >= 3" (click)="step.set(step() + 1)">Next</button>
                </div>
              </div>
              <ol sbStepper [value]="step()" orientation="horizontal">
                <li sbStepperItem [step]="1">
                  <sb-stepper-indicator />
                  <div>
                    <sb-stepper-title>Connect</sb-stepper-title>
                    <sb-stepper-description>Source credentials</sb-stepper-description>
                  </div>
                </li>
                <li sbStepperItem [step]="2">
                  <sb-stepper-indicator />
                  <div>
                    <sb-stepper-title>Map fields</sb-stepper-title>
                    <sb-stepper-description>Match columns</sb-stepper-description>
                  </div>
                </li>
                <li sbStepperItem [step]="3">
                  <sb-stepper-indicator />
                  <div>
                    <sb-stepper-title>Review</sb-stepper-title>
                    <sb-stepper-description>Run import</sb-stepper-description>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .circle {
        --_size: 5.5rem;
        --_track: color-mix(in oklch, var(--border) 90%, transparent);
        --_value: 0;
        width: var(--_size);
        height: var(--_size);
        border-radius: 999px;
        background: conic-gradient(var(--foreground) calc(var(--_value) * 1%), var(--_track) 0);
        display: grid;
        place-items: center;
      }

      .circleInner {
        width: calc(var(--_size) - 0.85rem);
        height: calc(var(--_size) - 0.85rem);
        border-radius: 999px;
        background: var(--background);
        display: grid;
        place-items: center;
        font-variant-numeric: tabular-nums;
        font-size: 0.925rem;
        font-weight: 600;
      }
    }
  `,
})
export class ProgressPage {
  protected readonly bar = signal(18);
  protected readonly circle = signal(42);
  protected readonly step = signal(2);

  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    // The demo progress runs in the browser only; it stops when the page is destroyed.
    afterNextRender(() => {
      this.timer = setInterval(() => {
        this.bar.update((value) => (value >= 100 ? 12 : value + 8));
        this.circle.update((value) => (value >= 100 ? 20 : value + 6));
      }, 900);
    });
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }
}
