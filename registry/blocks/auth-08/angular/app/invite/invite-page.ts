import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck, LucideUserPlus } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

// &ngsp; keeps the space between the spans: Angular drops whitespace-only text between elements.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-invite-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideUserPlus, SbAvatarImports, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <article class="w-100 d-flex flex-column gap-5" style="max-width: 38rem">
        <header class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3">
          <span class="d-inline-flex align-items-center gap-2 small fw-medium">
            <svg lucideUserPlus [size]="15" aria-hidden="true"></svg>
            Workspace invitation
          </span>
          <span class="fg-3 small">Expires in 6 days</span>
        </header>

        <div class="d-flex flex-column gap-3">
          <div class="d-flex align-items-center gap-3">
            <sb-avatar>
              <sb-avatar-fallback>JK</sb-avatar-fallback>
            </sb-avatar>
            <div class="small">
              <span class="fw-medium">Jordan Kim</span>&ngsp;<span class="fg-3">invited you to join</span>
            </div>
          </div>

          <h1 class="mb-0" style="font-size: clamp(2.25rem, 5vw, 3.5rem); letter-spacing: -0.045em; line-height: 0.98">
            Northwind / Product
          </h1>
          <p class="fg-3 mb-0" style="max-width: 32rem; line-height: 1.55">
            Review briefs, leave inline decisions, and publish the Friday summary with the core product team.
          </p>
        </div>

        <dl class="d-grid grid-cols-1 sm:grid-cols-3 gap-4 border-top border-bottom py-4 mb-0">
          <div>
            <dt class="fg-3 small fw-normal mb-1">Your role</dt>
            <dd class="mb-0">
              <span sbBadge variant="outline">Editor</span>
            </dd>
          </div>
          <div>
            <dt class="fg-3 small fw-normal mb-1">Workspace</dt>
            <dd class="mb-0 font-monospace small">northwind.acme.app</dd>
          </div>
          <div>
            <dt class="fg-3 small fw-normal mb-1">Teammates</dt>
            <dd class="mb-0">
              <sb-avatar-group>
                <sb-avatar size="sm"><sb-avatar-fallback>AO</sb-avatar-fallback></sb-avatar>
                <sb-avatar size="sm"><sb-avatar-fallback>ML</sb-avatar-fallback></sb-avatar>
                <sb-avatar size="sm"><sb-avatar-fallback>SR</sb-avatar-fallback></sb-avatar>
                <sb-avatar-group-count>+8</sb-avatar-group-count>
              </sb-avatar-group>
            </dd>
          </div>
        </dl>

        @switch (decision()) {
          @case ("pending") {
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
              <div class="d-flex flex-wrap gap-2">
                <button sbButton type="button" (click)="decision.set('accepted')">Accept invitation</button>
                <button sbButton type="button" variant="outline" (click)="decision.set('declined')">Decline</button>
              </div>
              <p class="fg-3 small mb-0">Signed in as amina&#64;northwind.com</p>
            </div>
          }
          @case ("accepted") {
            <div
              role="status"
              class="d-flex flex-wrap align-items-center justify-content-between gap-3 bg-1 p-4"
              style="border-radius: var(--radius)"
            >
              <div class="d-flex align-items-center gap-2">
                <svg lucideCheck [size]="16" aria-hidden="true"></svg>
                <span class="fw-medium">You joined Northwind / Product as Editor.</span>
              </div>
              <button sbButton type="button" variant="ghost" size="sm" (click)="decision.set('pending')">Reset preview</button>
            </div>
          }
          @default {
            <div
              role="status"
              class="d-flex flex-wrap align-items-center justify-content-between gap-3 border p-4"
              style="border-radius: var(--radius)"
            >
              <span class="fg-3 small">Invitation declined. Jordan will not be notified until you confirm.</span>
              <button sbButton type="button" variant="outline" size="sm" (click)="decision.set('pending')">Undo</button>
            </div>
          }
        }
      </article>
    </main>
  `,
})
export class InvitePage {
  protected readonly decision = signal<"pending" | "accepted" | "declined">("pending");
}
