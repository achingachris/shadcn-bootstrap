import { ChangeDetectionStrategy, Component, computed, effect, signal } from "@angular/core";
import { LucideX } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";

type Story = { id: string; name: string; initials: string; seen: boolean; frames: string[] };

const stories: Story[] = [
  { id: "s1", name: "Mei", initials: "ML", seen: false, frames: ["Pricing sign-off day", "Desk setup for focus Friday"] },
  { id: "s2", name: "Elena", initials: "EV", seen: false, frames: ["Cover lockup v3"] },
  { id: "s3", name: "Samir", initials: "SR", seen: true, frames: ["Frankfurt lights green"] },
  { id: "s4", name: "Jon", initials: "JP", seen: true, frames: ["Docs sprint board"] },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-stories-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideX, SbAvatarImports, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header>
        <p class="fg-3 small mb-1">Today</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Stories</h1>
      </header>

      <ul class="list-unstyled d-flex gap-3 overflow-auto mb-0 pb-1" aria-label="Stories strip">
        @for (s of stories; track s.id) {
          <li>
            <button
              type="button"
              class="border-0 bg-transparent p-0 d-flex flex-column align-items-center gap-2"
              style="cursor: pointer; color: var(--foreground)"
              (click)="open(s.id)"
            >
              <span class="ring" [class.ringSeen]="seen()[s.id]">
                <sb-avatar style="border: 2px solid var(--background)">
                  <sb-avatar-fallback>{{ s.initials }}</sb-avatar-fallback>
                </sb-avatar>
              </span>
              <span class="small">{{ s.name }}</span>
            </button>
          </li>
        }
      </ul>

      @if (current(); as story) {
        <div class="viewer" role="dialog" [attr.aria-label]="storyLabel(story)">
          <div class="progressRow" aria-hidden="true">
            @for (f of story.frames; track $index; let i = $index) {
              <div class="seg" [attr.data-done]="i < frame()" [attr.data-active]="i === frame()">
                <div class="segFill"></div>
              </div>
            }
          </div>
          <div class="px-3 d-flex align-items-center justify-content-between" style="color: inherit">
            <div class="d-flex align-items-center gap-2">
              <sb-avatar><sb-avatar-fallback>{{ story.initials }}</sb-avatar-fallback></sb-avatar>
              <span class="small fw-medium" style="color: inherit">{{ story.name }}</span>
            </div>
            <button
              sbButton
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-label="Close story"
              style="--bs-btn-color: var(--background); --bs-btn-hover-color: var(--background); --bs-btn-hover-bg: color-mix(in oklab, var(--background) 12%, transparent)"
              (click)="active.set(null)"
            >
              <svg lucideX [size]="16"></svg>
            </button>
          </div>
          <button
            type="button"
            class="flex-grow-1 border-0 d-flex align-items-center justify-content-center px-4 text-center"
            style="background: transparent; color: inherit; cursor: pointer; min-height: 14rem"
            (click)="advance(story)"
          >
            <p class="h4 mb-0" style="color: inherit; letter-spacing: -0.03em">{{ story.frames[frame()] }}</p>
          </button>
        </div>
      } @else {
        <p class="fg-3 mb-0">Select a story to open the viewer.</p>
      }
    </main>
  `,
  styles: `
    @layer custom {
      .ring {
        padding: 2px;
        border-radius: 999px;
        background: var(--foreground);
      }

      .ringSeen {
        background: var(--border);
      }

      .viewer {
        background: var(--foreground);
        color: var(--background);
        border-radius: var(--radius);
        min-height: 22rem;
        display: flex;
        flex-direction: column;
      }

      .progressRow {
        display: flex;
        gap: 0.25rem;
        padding: 0.75rem;
      }

      .seg {
        flex: 1;
        height: 0.2rem;
        border-radius: 999px;
        background: color-mix(in oklab, var(--background) 25%, transparent);
        overflow: hidden;
      }

      .segFill {
        height: 100%;
        background: var(--background);
        width: 0;
      }

      .seg[data-done="true"] .segFill {
        width: 100%;
      }

      .seg[data-active="true"] .segFill {
        width: 100%;
        animation: sb-story 4s linear forwards;
      }

      @keyframes sb-story {
        from { width: 0; }
        to { width: 100%; }
      }

      @media (prefers-reduced-motion: reduce) {
        .seg[data-active="true"] .segFill {
          animation: none;
          width: 100%;
        }
      }
    }
  `,
})
export class StoriesPage {
  protected readonly stories = stories;
  protected readonly active = signal<string | null>(null);
  protected readonly frame = signal(0);
  protected readonly seen = signal<Record<string, boolean>>(Object.fromEntries(stories.map((s) => [s.id, s.seen])));
  protected readonly current = computed(() => stories.find((s) => s.id === this.active()) ?? null);

  constructor() {
    // Each frame shows for 4 seconds, then the next frame, then the next story; the timer restarts
    // whenever the story or the frame changes.
    effect((onCleanup) => {
      const story = this.current();
      const index = this.frame();
      if (!story) return;
      const id = setTimeout(() => {
        if (index < story.frames.length - 1) this.frame.set(index + 1);
        else {
          this.seen.update((prev) => ({ ...prev, [story.id]: true }));
          const idx = stories.findIndex((s) => s.id === story.id);
          const next = stories[idx + 1];
          this.active.set(next ? next.id : null);
          this.frame.set(0);
        }
      }, 4000);
      onCleanup(() => clearTimeout(id));
    });
  }

  protected storyLabel(story: Story) {
    return `${story.name}'s story`;
  }

  protected open(id: string) {
    this.active.set(id);
    this.frame.set(0);
  }

  protected advance(story: Story) {
    if (this.frame() < story.frames.length - 1) this.frame.update((f) => f + 1);
    else {
      this.seen.update((prev) => ({ ...prev, [story.id]: true }));
      this.active.set(null);
    }
  }
}
