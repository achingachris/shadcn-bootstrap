import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from "@angular/core";
import { LucideHome, LucideSettings, LucideUser } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbProgress } from "@/components/ui/progress";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-splash-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideHome, LucideSettings, LucideUser, SbButton, SbProgress],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
      <div class="frame" aria-label="Phone preview">
        <div class="splash" [class.splashHidden]="ready()" [attr.aria-hidden]="ready()" role="status">
          <div class="mark" style="color: inherit">N</div>
          <div class="text-center">
            <p class="h4 mb-1" style="color: inherit; letter-spacing: -0.03em">Northwind</p>
            <p class="small mb-0" style="color: inherit; opacity: 0.72">Preparing your workspace</p>
          </div>
          <div class="w-100" style="max-width: 12rem">
            <sb-progress [value]="value()" aria-label="Loading progress" />
          </div>
        </div>

        <div class="app">
          <header class="px-3 py-3 border-bottom">
            <p class="fg-3 small mb-0">Good afternoon</p>
            <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Home</h1>
          </header>
          <div class="flex-fill overflow-auto px-3 py-4">
            <p class="mb-3">Your dashboards, inbox, and team notes are ready.</p>
            <button sbButton type="button" class="w-100 mb-2">Open today's brief</button>
            <button sbButton type="button" variant="outline" class="w-100" (click)="start()">Replay splash</button>
          </div>
          <nav class="border-top px-3 py-2 d-flex justify-content-around" aria-label="Primary">
            <button sbButton type="button" variant="ghost" size="sm" aria-current="page">
              <svg lucideHome [size]="16" aria-hidden="true"></svg>
              Home
            </button>
            <button sbButton type="button" variant="ghost" size="sm">
              <svg lucideUser [size]="16" aria-hidden="true"></svg>
              Profile
            </button>
            <button sbButton type="button" variant="ghost" size="sm">
              <svg lucideSettings [size]="16" aria-hidden="true"></svg>
              Settings
            </button>
          </nav>
        </div>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .frame {
        width: 100%;
        max-width: 375px;
        height: 720px;
        margin-inline: auto;
        border: 1px solid var(--border);
        border-radius: 1.75rem;
        overflow: hidden;
        position: relative;
        background: var(--background);
      }

      .splash {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1rem;
        padding: 2rem;
        background: var(--foreground);
        color: var(--background);
        z-index: 2;
        transition: opacity 280ms ease, visibility 280ms ease;
      }

      .splashHidden {
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
      }

      .mark {
        width: 4rem;
        height: 4rem;
        border-radius: 1rem;
        display: grid;
        place-items: center;
        border: 1px solid color-mix(in oklab, var(--background) 35%, transparent);
        font-size: 1.5rem;
        font-weight: 700;
        letter-spacing: -0.04em;
      }

      .app {
        height: 100%;
        display: flex;
        flex-direction: column;
      }

      @media (prefers-reduced-motion: reduce) {
        .splash {
          transition: none;
        }
      }
    }
  `,
})
export class SplashPage {
  protected readonly ready = signal(false);
  protected readonly progress = signal(12);
  protected readonly value = computed(() => Math.min(this.progress(), 100));
  private tick: number | undefined;

  constructor() {
    // Browser only, like React's useEffect: the splash starts once the page has rendered.
    afterNextRender(() => this.start());
    inject(DestroyRef).onDestroy(() => {
      if (this.tick !== undefined) window.clearInterval(this.tick);
    });
  }

  // Runs the splash: the bar fills in steps, then the splash fades out and hands over to the app.
  protected start() {
    window.clearInterval(this.tick);
    this.ready.set(false);
    this.progress.set(12);
    this.tick = window.setInterval(() => {
      if (this.progress() >= 100) {
        window.clearInterval(this.tick);
        this.ready.set(true);
        this.progress.set(100);
        return;
      }
      this.progress.update((value) => value + 18);
    }, 280);
  }
}
