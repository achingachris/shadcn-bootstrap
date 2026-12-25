import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from "@angular/core";
import { LucideArrowDown } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbSpinner } from "@/components/ui/spinner";

const seed = [
  { id: "a1", title: "Invoice #2041 paid", meta: "Finance · Just now" },
  { id: "a2", title: "Design review booked", meta: "Calendar · 12 min ago" },
  { id: "a3", title: "API latency recovered", meta: "Ops · 41 min ago" },
  { id: "a4", title: "New comment on brief", meta: "Docs · 2h ago" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-pull-refresh-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowDown, SbBadge, SbButton, SbSpinner],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
      <div class="frame" aria-label="Phone preview">
        <header class="px-3 py-3 border-bottom d-flex align-items-end justify-content-between gap-2">
          <div>
            <p class="fg-3 small mb-0">Activity</p>
            <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Updates</h1>
          </div>
          <button sbButton type="button" size="sm" variant="outline" [disabled]="refreshing()" (click)="refresh()">
            Refresh
          </button>
        </header>

        <div
          class="scroll"
          (touchstart)="onTouchStart($event)"
          (touchmove)="onTouchMove($event)"
          (touchend)="onTouchEnd()"
        >
          <div class="indicator" [class.indicatorVisible]="pull() > 8 || refreshing()" aria-live="polite">
            @if (refreshing()) {
              <svg sbSpinner width="16" height="16"></svg>
              Refreshing
            } @else {
              <svg lucideArrowDown [size]="14" aria-hidden="true"></svg>
              {{ pull() > 56 ? "Release to refresh" : "Pull to refresh" }}
            }
          </div>

          <ul class="list-unstyled mb-0 px-3 pb-4">
            @for (item of items(); track item.id; let index = $index) {
              <li class="py-3 d-flex align-items-start justify-content-between gap-3" [class.border-top]="index > 0">
                <div>
                  <p class="mb-0 fw-medium">{{ item.title }}</p>
                  <p class="fg-3 small mb-0">{{ item.meta }}</p>
                </div>
                @if (index === 0) {
                  <span sbBadge variant="secondary">New</span>
                }
              </li>
            }
          </ul>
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
        background: var(--background);
        display: flex;
        flex-direction: column;
      }

      .scroll {
        flex: 1;
        min-height: 0;
        overflow: auto;
        overscroll-behavior: contain;
        touch-action: pan-y;
      }

      .indicator {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        height: 0;
        overflow: hidden;
        color: var(--muted-foreground, var(--foreground));
        font-size: 0.8125rem;
        transition: height 160ms ease;
      }

      .indicatorVisible {
        height: 2.75rem;
      }

      @media (prefers-reduced-motion: reduce) {
        .indicator {
          transition: none;
        }
      }
    }
  `,
})
export class PullRefreshPage {
  protected readonly items = signal(seed);
  protected readonly refreshing = signal(false);
  protected readonly pull = signal(0);
  private startY: number | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected refresh() {
    if (this.refreshing()) return;
    this.refreshing.set(true);
    this.timer = setTimeout(() => {
      this.items.update((prev) => [
        {
          id: `a-${Date.now()}`,
          title: "Synced activity feed",
          meta: "System · Just now",
        },
        ...prev,
      ]);
      this.refreshing.set(false);
      this.pull.set(0);
    }, 900);
  }

  protected onTouchStart(event: TouchEvent) {
    if ((event.currentTarget as HTMLElement).scrollTop > 0 || this.refreshing()) return;
    this.startY = event.touches[0]?.clientY ?? null;
  }

  protected onTouchMove(event: TouchEvent) {
    if (this.startY === null) return;
    const delta = (event.touches[0]?.clientY ?? 0) - this.startY;
    this.pull.set(Math.max(0, Math.min(72, delta)));
  }

  protected onTouchEnd() {
    if (this.pull() > 56) this.refresh();
    else this.pull.set(0);
    this.startY = null;
  }
}
