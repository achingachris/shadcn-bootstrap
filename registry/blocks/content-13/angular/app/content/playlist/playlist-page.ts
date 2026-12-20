import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucidePause, LucidePlay, LucideSkipBack, LucideSkipForward } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbGridImports } from "@/components/ui/grid";
import { SbSeparator } from "@/components/ui/separator";
import { SbImage } from "@/components/ui/image";

const tracks = [
  { id: "1", title: "Opening theme", artist: "Acme Ensemble", length: "2:14" },
  { id: "2", title: "Measure twice", artist: "Okello", length: "3:48" },
  { id: "3", title: "Hairline rules", artist: "North Studio", length: "4:02" },
  { id: "4", title: "Footnote waltz", artist: "Desk Quartet", length: "3:21" },
  { id: "5", title: "Closing credits", artist: "Acme Ensemble", length: "2:55" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-playlist-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePause, LucidePlay, LucideSkipBack, LucideSkipForward, SbBadge, SbButton, SbGridImports, SbSeparator, SbImage],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="mx-auto" style="max-width: 56rem">
        <div sbRow [gutter]="6">
          <div sbCol [span]="12" [lg]="5">
            <div class="p-5 d-flex flex-column gap-4" style="background: var(--foreground); color: var(--background)">
              <span
                sbBadge
                variant="outline"
                class="align-self-start"
                style="border-color: color-mix(in oklab, var(--background) 40%, transparent); color: inherit"
              >
                Now playing
              </span>
              <img
                sbImage
                fluid
                src="/placeholder.svg"
                alt=""
                class="w-100 object-fit-cover"
                style="aspect-ratio: 1; border: 1px solid color-mix(in oklab, var(--background) 25%, transparent)"
              />
              <div>
                <h1 class="h4 mb-1" style="letter-spacing: -0.02em; color: inherit">{{ current().title }}</h1>
                <p class="mb-0" style="opacity: 0.75">{{ current().artist }}</p>
              </div>
              <div class="d-flex align-items-center justify-content-center gap-2">
                <button
                  sbButton
                  type="button"
                  size="icon"
                  variant="outline"
                  aria-label="Previous track"
                  [style]="outlineOnDark"
                  (click)="playAt(-1)"
                >
                  <svg lucideSkipBack aria-hidden="true"></svg>
                </button>
                <button
                  sbButton
                  type="button"
                  size="icon"
                  [attr.aria-label]="playing() ? 'Pause' : 'Play'"
                  [style]="solidOnDark"
                  (click)="playing.set(!playing())"
                >
                  @if (playing()) {
                    <svg lucidePause aria-hidden="true"></svg>
                  } @else {
                    <svg lucidePlay aria-hidden="true"></svg>
                  }
                </button>
                <button
                  sbButton
                  type="button"
                  size="icon"
                  variant="outline"
                  aria-label="Next track"
                  [style]="outlineOnDark"
                  (click)="playAt(1)"
                >
                  <svg lucideSkipForward aria-hidden="true"></svg>
                </button>
              </div>
            </div>
          </div>

          <div sbCol [span]="12" [lg]="7">
            <div class="d-flex align-items-baseline justify-content-between gap-3 mb-3">
              <h2 class="h5 mb-0">Up next</h2>
              <p class="fg-3 small mb-0">{{ queue().length }} in queue</p>
            </div>
            <ul class="list-unstyled d-flex flex-column mb-0">
              @for (item of queue(); track item.id; let index = $index, last = $last) {
                <li>
                  <button type="button" class="btn btn-text w-100 justify-content-between px-2 py-3" (click)="play(item.id)">
                    <span class="d-flex align-items-center gap-3 text-start min-w-0">
                      <span class="fg-3 font-tabular-nums" style="width: 1.25rem">{{ index + 1 }}</span>
                      <span class="d-flex flex-column min-w-0">
                        <span class="fw-semibold text-truncate">{{ item.title }}</span>
                        <span class="fg-3 small text-truncate">{{ item.artist }}</span>
                      </span>
                    </span>
                    <span class="fg-3 small font-tabular-nums">{{ item.length }}</span>
                  </button>
                  @if (!last) {
                    <sb-separator />
                  }
                </li>
              }
            </ul>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PlaylistPage {
  /** Light outline buttons on the dark now-playing panel. */
  protected readonly outlineOnDark = {
    "--bs-btn-color": "var(--background)",
    "--bs-btn-bg": "transparent",
    "--bs-btn-border-color": "color-mix(in oklab, var(--background) 45%, transparent)",
    "--bs-btn-hover-color": "var(--background)",
    "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 12%, transparent)",
    "--bs-btn-hover-border-color": "var(--background)",
  };

  protected readonly solidOnDark = {
    "--bs-btn-color": "var(--foreground)",
    "--bs-btn-bg": "var(--background)",
    "--bs-btn-border-color": "var(--background)",
    "--bs-btn-hover-color": "var(--foreground)",
    "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 90%, var(--foreground))",
    "--bs-btn-hover-border-color": "var(--background)",
  };

  protected readonly currentId = signal("2");
  protected readonly playing = signal(true);
  protected readonly currentIndex = computed(() => tracks.findIndex((track) => track.id === this.currentId()));
  protected readonly current = computed(() => tracks[this.currentIndex()] ?? tracks[0]!);
  protected readonly queue = computed(() => tracks.filter((track) => track.id !== this.current().id));

  protected play(id: string) {
    this.currentId.set(id);
    this.playing.set(true);
  }

  protected playAt(offset: number) {
    const next = tracks[(this.currentIndex() + offset + tracks.length) % tracks.length];
    if (!next) return;
    this.play(next.id);
  }
}
