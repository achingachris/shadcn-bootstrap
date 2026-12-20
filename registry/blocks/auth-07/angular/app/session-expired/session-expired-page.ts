import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideClock, LucideFingerprint, LucideLogOut } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// The backdrop's grid is .backdrop-grid, not .grid as in the React module: component styles keep the
// class name global, and Bootstrap's own .grid utility would also apply to it.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-session-expired-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideClock, LucideFingerprint, LucideLogOut, SbAvatarImports, SbBadge, SbButton, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="stage">
      <div class="backdrop" aria-hidden="true">
        <div class="bar"></div>
        <div class="backdrop-grid">
          <div class="pane"></div>
          <div class="pane"></div>
          <div class="pane"></div>
        </div>
      </div>

      <section
        class="position-relative w-100 bg-body border p-5 md:p-7 d-flex flex-column gap-4"
        style="max-width: 26rem; border-radius: calc(var(--radius) + 4px)"
      >
        <div class="d-flex align-items-center justify-content-between gap-2">
          <span sbBadge variant="outline" class="d-inline-flex align-items-center gap-1">
            <svg lucideClock [size]="12" aria-hidden="true"></svg>
            Session expired
          </span>
          <span class="fg-3 small">Idle 30m</span>
        </div>

        <div class="d-flex align-items-center gap-3 border-top border-bottom py-3">
          <sb-avatar>
            <sb-avatar-fallback>AO</sb-avatar-fallback>
          </sb-avatar>
          <div class="min-w-0">
            <p class="mb-0 fw-medium">Amina Okonkwo</p>
            <p class="fg-3 small mb-0 text-truncate">amina&#64;northwind.com</p>
          </div>
        </div>

        @if (unlocked()) {
          <div role="status" class="d-flex flex-column gap-3">
            <h1 class="h4 mb-0" style="letter-spacing: -0.03em">Session restored</h1>
            <p class="fg-3 small mb-0">Your unsaved draft on Q3 Launch Brief is still intact.</p>
            <div>
              <button sbButton type="button" variant="outline" size="sm" (click)="lockAgain()">Lock again</button>
            </div>
          </div>
        } @else {
          <form class="d-flex flex-column gap-4" (submit)="$event.preventDefault(); unlocked.set(true)">
            <div>
              <h1 class="h4 mb-1" style="letter-spacing: -0.03em">Confirm it is still you</h1>
              <p class="fg-3 small mb-0">
                For security, Northwind locks inactive sessions. Your draft is saved locally.
              </p>
            </div>

            <sb-field-group>
              <sb-field>
                <label sbFieldLabel for="reauth-password">Password</label>
                <input
                  sbInput
                  id="reauth-password"
                  type="password"
                  autocomplete="current-password"
                  required
                  [value]="password()"
                  (input)="password.set(valueOf($event))"
                />
                <sb-field-description>Password managers and paste are supported.</sb-field-description>
              </sb-field>
            </sb-field-group>

            <div class="d-flex flex-column gap-2">
              <button sbButton type="submit" class="w-100">Unlock workspace</button>
              <button sbButton type="button" variant="outline" class="w-100" (click)="unlocked.set(true)">
                <svg lucideFingerprint [size]="15" aria-hidden="true"></svg>
                Unlock with passkey
              </button>
            </div>

            <div class="border-top pt-3 d-flex align-items-center justify-content-between small">
              <span class="fg-3">Not Amina?</span>
              <a href="#" class="d-inline-flex align-items-center gap-1 fg-body">
                <svg lucideLogOut [size]="14" aria-hidden="true"></svg>
                Switch account
              </a>
            </div>
          </form>
        }
      </section>
    </main>
  `,
  styles: `
    @layer custom {
      .stage {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        padding: 1.75rem;
        overflow: hidden;
        background: var(--muted);
      }

      .backdrop {
        position: absolute;
        inset: 1.5rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        pointer-events: none;
        opacity: 0.45;
      }

      .bar {
        height: 2.5rem;
        background: var(--background);
        border: 1px solid var(--border);
        border-radius: var(--radius);
      }

      .backdrop-grid {
        display: grid;
        flex: 1;
        grid-template-columns: 14rem 1fr 16rem;
        gap: 1rem;
      }

      .pane {
        background: var(--background);
        border: 1px solid var(--border);
        border-radius: var(--radius);
      }

      @media (max-width: 767.98px) {
        .backdrop-grid {
          grid-template-columns: 1fr;
        }
      }
    }
  `,
})
export class SessionExpiredPage {
  protected readonly password = signal("");
  protected readonly unlocked = signal(false);

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }

  protected lockAgain() {
    this.unlocked.set(false);
    this.password.set("");
  }
}
