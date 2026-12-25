import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideMaximize2, LucidePause, LucidePlay, LucideVolume2 } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbProgress } from "@/components/ui/progress";
import { SbSeparator } from "@/components/ui/separator";
import { SbImage } from "@/components/ui/image";

const chapters = [
  { id: "intro", label: "Introduction", start: "0:00", seconds: 0 },
  { id: "setup", label: "Project setup", start: "1:42", seconds: 102 },
  { id: "tokens", label: "Tokens and themes", start: "4:18", seconds: 258 },
  { id: "ship", label: "Shipping the page", start: "8:05", seconds: 485 },
];

const DURATION = 612;

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-video-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideMaximize2, LucidePause, LucidePlay, LucideVolume2, SbButton, SbProgress, SbSeparator, SbImage],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="mx-auto d-flex flex-column gap-5" style="max-width: 52rem">
        <header>
          <h1 class="h2 mb-2" style="letter-spacing: -0.03em">Building a reading layout</h1>
          <p class="fg-3 mb-0">Custom controls on a poster frame. Chapters jump the scrubber; nothing autoplays.</p>
        </header>

        <div class="stage">
          <img sbImage fluid src="/placeholder.svg" alt="" />
          <div class="controls">
            <sb-progress [value]="(position() / duration) * 100" aria-label="Playback progress" />
            <div class="d-flex align-items-center justify-content-between gap-3">
              <div class="d-flex align-items-center gap-2">
                <button
                  sbButton
                  type="button"
                  size="icon-sm"
                  variant="outline"
                  [attr.aria-label]="playing() ? 'Pause' : 'Play'"
                  (click)="playing.set(!playing())"
                >
                  @if (playing()) {
                    <svg lucidePause aria-hidden="true"></svg>
                  } @else {
                    <svg lucidePlay aria-hidden="true"></svg>
                  }
                </button>
                <button sbButton type="button" size="icon-sm" variant="outline" aria-label="Volume">
                  <svg lucideVolume2 aria-hidden="true"></svg>
                </button>
                <span class="small font-tabular-nums">{{ formatTime(position()) }} / {{ formatTime(duration) }}</span>
              </div>
              <button sbButton type="button" size="icon-sm" variant="outline" aria-label="Fullscreen">
                <svg lucideMaximize2 aria-hidden="true"></svg>
              </button>
            </div>
          </div>
        </div>

        <div>
          <h2 class="h6 text-uppercase fg-3 mb-3" style="letter-spacing: 0.06em">Chapters</h2>
          <ul class="list-unstyled d-flex flex-column gap-1 mb-0">
            @for (chapter of chapters; track chapter.id; let index = $index, last = $last) {
              <li>
                <button
                  type="button"
                  class="btn btn-text btn-sm w-100 justify-content-between px-3"
                  [class.chapter-active]="chapter.id === active().id"
                  [attr.aria-current]="chapter.id === active().id ? 'true' : null"
                  (click)="jump(chapter.seconds)"
                >
                  <span><span class="fg-3 me-2 font-tabular-nums">{{ index + 1 }}.</span>{{ chapter.label }}</span>
                  <span class="fg-3 font-tabular-nums">{{ chapter.start }}</span>
                </button>
                @if (!last) {
                  <sb-separator class="my-1" />
                }
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .stage {
        position: relative;
        overflow: hidden;
        border: 1px solid var(--border);
        background: color-mix(in oklab, var(--foreground) 8%, var(--background));
        aspect-ratio: 16 / 9;
      }

      .stage img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.55;
      }

      .controls {
        position: absolute;
        inset-inline: 0;
        bottom: 0;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1rem;
        background: linear-gradient(transparent, color-mix(in oklab, var(--foreground) 55%, transparent));
        color: var(--background);
      }

      .controls :is(button) {
        --bs-btn-color: var(--background);
        --bs-btn-bg: transparent;
        --bs-btn-border-color: color-mix(in oklab, var(--background) 55%, transparent);
        --bs-btn-hover-color: var(--background);
        --bs-btn-hover-bg: color-mix(in oklab, var(--background) 12%, transparent);
        --bs-btn-hover-border-color: var(--background);
      }

      .chapter-active {
        background: var(--background);
        box-shadow: inset 0 0 0 1px var(--border);
        font-weight: 600;
      }
    }
  `,
})
export class VideoPage {
  protected readonly chapters = chapters;
  protected readonly duration = DURATION;
  protected readonly formatTime = formatTime;
  protected readonly playing = signal(false);
  protected readonly position = signal(102);
  protected readonly active = computed(
    () => [...chapters].reverse().find((chapter) => this.position() >= chapter.seconds) ?? chapters[0]!,
  );

  protected jump(seconds: number) {
    this.position.set(seconds);
    this.playing.set(true);
  }
}
