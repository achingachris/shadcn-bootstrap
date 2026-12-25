import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from "@angular/core";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";

const people = [
  { id: "1", name: "Elena Voss", initials: "EV", status: "online" as const },
  { id: "2", name: "Samir Rahman", initials: "SR", status: "away" as const },
  { id: "3", name: "Mei Lin", initials: "ML", status: "busy" as const },
  { id: "4", name: "Jon Park", initials: "JP", status: "offline" as const },
];

const statusColor: Record<string, string> = {
  online: "var(--foreground)",
  away: "var(--muted-foreground)",
  busy: "var(--destructive)",
  offline: "var(--border)",
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-presence-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAvatarImports, SbBadge, SbButton, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 36rem">
      <header>
        <p class="fg-3 small mb-1">Live presence</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Who is around</h1>
      </header>

      <ul class="list-unstyled d-flex flex-column gap-3 mb-0">
        @for (p of people; track p.id) {
          <li class="d-flex align-items-center justify-content-between gap-3 border-bottom pb-3">
            <div class="d-flex align-items-center gap-3">
              <div class="position-relative">
                <sb-avatar>
                  <sb-avatar-fallback>{{ p.initials }}</sb-avatar-fallback>
                </sb-avatar>
                <span
                  class="position-absolute bottom-0 end-0 presence"
                  [style.background]="statusColor[p.status]"
                  aria-hidden="true"
                ></span>
              </div>
              <div>
                <p class="mb-0 fw-medium">{{ p.name }}</p>
                <p class="mb-0 fg-3 small text-capitalize">{{ p.status }}</p>
              </div>
            </div>
            <span sbBadge variant="outline" class="text-capitalize">{{ p.status }}</span>
          </li>
        }
      </ul>

      <section class="border p-4" style="border-radius: var(--radius)" aria-live="polite">
        <div class="d-flex align-items-center gap-3 mb-3">
          <sb-avatar>
            <sb-avatar-fallback>EV</sb-avatar-fallback>
          </sb-avatar>
          <div>
            <p class="mb-0 fw-medium">Elena Voss</p>
            <p class="mb-0 fg-3 small">In Design critique</p>
          </div>
        </div>
        <sb-separator class="mb-3" />
        @if (typing()) {
          <div class="d-flex align-items-center gap-2" role="status">
            <span class="d-inline-flex gap-1 px-3 py-2 bg-1" style="border-radius: 999px">
              <span class="dot"></span>
              <span class="dot"></span>
              <span class="dot"></span>
            </span>
            <span class="fg-3 small">Elena is typing</span>
          </div>
        } @else {
          <p class="mb-0 small">Elena stopped typing.</p>
        }
        <div class="mt-3">
          <button sbButton type="button" size="sm" variant="outline" (click)="toggle()">Toggle typing</button>
        </div>
      </section>
    </main>
  `,
  styles: `
    @layer custom {
      .dot {
        width: 0.4rem;
        height: 0.4rem;
        border-radius: 999px;
        background: currentColor;
        animation: sb-bounce 1.1s ease-in-out infinite;
      }

      .dot:nth-child(2) {
        animation-delay: 0.15s;
      }

      .dot:nth-child(3) {
        animation-delay: 0.3s;
      }

      .presence {
        width: 0.55rem;
        height: 0.55rem;
        border-radius: 999px;
        border: 2px solid var(--background);
      }

      @keyframes sb-bounce {
        0%,
        80%,
        100% {
          transform: translateY(0);
          opacity: 0.35;
        }
        40% {
          transform: translateY(-0.2rem);
          opacity: 1;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .dot {
          animation: none;
          opacity: 0.7;
        }
      }
    }
  `,
})
export class PresencePage {
  protected readonly people = people;
  protected readonly statusColor = statusColor;
  protected readonly typing = signal(true);

  constructor() {
    // Browser only, as React's useEffect: the typing indicator flips every 3.2 seconds.
    let id: number | undefined;
    afterNextRender(() => {
      id = window.setInterval(() => this.toggle(), 3200);
    });
    inject(DestroyRef).onDestroy(() => {
      if (id !== undefined) window.clearInterval(id);
    });
  }

  protected toggle() {
    this.typing.update((v) => !v);
  }
}
