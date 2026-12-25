import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucidePause, LucidePlay, LucideRotateCcw, LucideRotateCw } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbGridImports } from "@/components/ui/grid";
import { SbProgress } from "@/components/ui/progress";
import { SbSeparator } from "@/components/ui/separator";
import { SbImage } from "@/components/ui/image";

const speeds = [0.75, 1, 1.25, 1.5, 2] as const;
const DURATION = 48 * 60 + 12;

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-podcast-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucidePause,
    LucidePlay,
    LucideRotateCcw,
    LucideRotateCw,
    SbBadge,
    SbButton,
    SbGridImports,
    SbProgress,
    SbSeparator,
    SbImage,
  ],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="mx-auto" style="max-width: 56rem">
        <div sbRow [gutter]="6">
          <div sbCol [span]="12" [lg]="5">
            <div class="border p-4 d-flex flex-column gap-4">
              <img sbImage fluid src="/placeholder.svg" alt="" class="w-100 object-fit-cover border" style="aspect-ratio: 1" />
              <div>
                <span sbBadge variant="outline" class="mb-2">Episode 48</span>
                <h1 class="h4 mb-1" style="letter-spacing: -0.02em">Measuring a reading column</h1>
                <p class="fg-3 small mb-0">Design Systems Weekly · May 12, 2026</p>
              </div>

              <div class="d-flex flex-column gap-2">
                <sb-progress [value]="(position() / duration) * 100" aria-label="Episode progress" />
                <div class="d-flex justify-content-between small fg-3 font-tabular-nums">
                  <span>{{ formatTime(position()) }}</span>
                  <span>{{ formatTime(duration) }}</span>
                </div>
              </div>

              <div class="d-flex align-items-center justify-content-center gap-2">
                <button sbButton type="button" variant="outline" size="icon" aria-label="Skip back 15 seconds" (click)="skip(-15)">
                  <svg lucideRotateCcw aria-hidden="true"></svg>
                </button>
                <button
                  sbButton
                  type="button"
                  size="icon"
                  [attr.aria-label]="playing() ? 'Pause' : 'Play'"
                  (click)="playing.set(!playing())"
                >
                  @if (playing()) {
                    <svg lucidePause aria-hidden="true"></svg>
                  } @else {
                    <svg lucidePlay aria-hidden="true"></svg>
                  }
                </button>
                <button sbButton type="button" variant="outline" size="icon" aria-label="Skip forward 30 seconds" (click)="skip(30)">
                  <svg lucideRotateCw aria-hidden="true"></svg>
                </button>
              </div>

              <div class="d-flex flex-wrap justify-content-center gap-1" role="group" aria-label="Playback speed">
                @for (value of speeds; track value) {
                  <button
                    sbButton
                    type="button"
                    size="sm"
                    [variant]="speed() === value ? 'default' : 'outline'"
                    [attr.aria-pressed]="speed() === value"
                    (click)="speed.set(value)"
                  >
                    {{ value }}x
                  </button>
                }
              </div>
            </div>
          </div>

          <div sbCol [span]="12" [lg]="7">
            <h2 class="h5 mb-3">Show notes</h2>
            <ol class="d-flex flex-column gap-3 ps-4 mb-0">
              <li>
                <button type="button" class="btn btn-text btn-sm p-0 align-baseline" (click)="position.set(90)">
                  <span class="font-tabular-nums me-2">1:30</span>
                  Why line length still matters on wide screens
                </button>
              </li>
              <li>
                <button type="button" class="btn btn-text btn-sm p-0 align-baseline" (click)="position.set(760)">
                  <span class="font-tabular-nums me-2">12:40</span>
                  Captions that work as a table of figures
                </button>
              </li>
              <li>
                <button type="button" class="btn btn-text btn-sm p-0 align-baseline" (click)="position.set(1680)">
                  <span class="font-tabular-nums me-2">28:00</span>
                  Footnotes versus sidebars
                </button>
              </li>
            </ol>
            <sb-separator class="my-4" />
            <p class="mb-0" style="max-width: 36rem">
              Guests walk through a published article and mark where the measure breaks. Links from the episode
              land in the resources list after the credits.
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PodcastPage {
  protected readonly speeds = speeds;
  protected readonly duration = DURATION;
  protected readonly formatTime = formatTime;
  protected readonly playing = signal(false);
  protected readonly position = signal(12 * 60 + 40);
  protected readonly speed = signal<(typeof speeds)[number]>(1);

  protected skip(delta: number) {
    this.position.update((current) => Math.min(DURATION, Math.max(0, current + delta)));
  }
}
