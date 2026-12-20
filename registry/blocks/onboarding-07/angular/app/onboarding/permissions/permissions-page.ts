import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideArrowRight, LucideBell, LucideCamera, LucideCheck, LucideDynamicIcon, LucideMapPin } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

type PermissionState = "pending" | "allowed" | "skipped";

const items = [
  {
    id: "notifications",
    icon: LucideBell,
    title: "Notifications",
    reason: "Alert you when a reviewer approves a brief or mentions you on a line.",
    detail: "No marketing messages. Quiet hours follow your timezone.",
  },
  {
    id: "location",
    icon: LucideMapPin,
    title: "Location",
    reason: "Set your working timezone automatically when you travel between offices.",
    detail: "City-level only. Never shared with external guests.",
  },
  {
    id: "camera",
    icon: LucideCamera,
    title: "Camera",
    reason: "Record short walkthrough clips directly inside a project review.",
    detail: "Only active while you explicitly press Record.",
  },
] as const;

type PermissionId = (typeof items)[number]["id"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-permissions-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, LucideCheck, LucideDynamicIcon, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <section class="w-100 d-flex flex-column gap-5" style="max-width: 46rem">
        <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
          <div style="max-width: 30rem">
            <p class="fg-3 small mb-2">Device permissions</p>
            <h1 class="mb-2" style="font-size: clamp(2rem, 4vw, 2.75rem); letter-spacing: -0.04em; line-height: 1.04">
              Turn on what helps, leave the rest off.
            </h1>
            <p class="fg-3 mb-0">
              Every permission is optional and can be revoked anytime from browser or workspace settings.
            </p>
          </div>
          <span class="fg-3 small" style="font-variant-numeric: tabular-nums">
            {{ allowedCount() }} of {{ items.length }} enabled
          </span>
        </header>

        <ul class="list-unstyled mb-0">
          @for (item of items; track item.id) {
            <li
              class="border-top py-4 d-flex flex-column md:flex-row align-items-start md:align-items-center justify-content-between gap-4"
            >
              <div class="d-flex align-items-start gap-3">
                <span
                  class="d-inline-flex align-items-center justify-content-center border bg-1 flex-shrink-0 mt-1"
                  style="width: 2.5rem; height: 2.5rem; border-radius: var(--radius)"
                >
                  <svg [lucideIcon]="item.icon" [size]="18" aria-hidden="true"></svg>
                </span>
                <div>
                  <div class="d-flex align-items-center gap-2 mb-1">
                    <h2 class="h5 mb-0">{{ item.title }}</h2>
                    <span sbBadge [variant]="states()[item.id] === 'allowed' ? 'default' : 'outline'">
                      {{ states()[item.id] === "allowed" ? "Allowed" : states()[item.id] === "skipped" ? "Not now" : "Not set" }}
                    </span>
                  </div>
                  <p class="mb-1 small">{{ item.reason }}</p>
                  <p class="fg-3 small mb-0">{{ item.detail }}</p>
                </div>
              </div>

              <div class="d-flex align-items-center gap-2 flex-shrink-0">
                <button
                  sbButton
                  type="button"
                  size="sm"
                  [variant]="states()[item.id] === 'allowed' ? 'secondary' : 'default'"
                  (click)="setPermission(item.id, 'allowed')"
                >
                  @if (states()[item.id] === "allowed") {
                    <svg lucideCheck [size]="14" aria-hidden="true"></svg>
                    Allowed
                  } @else {
                    Allow
                  }
                </button>
                <button sbButton type="button" size="sm" variant="outline" (click)="setPermission(item.id, 'skipped')">
                  Not now
                </button>
              </div>
            </li>
          }
        </ul>

        <footer class="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
          @if (saved()) {
            <p role="status" class="mb-0 small fw-medium">
              Preferences saved ({{ allowedCount() }} enabled). You can change these later in Settings.
            </p>
          } @else {
            <button sbButton type="button" variant="ghost" class="px-0" (click)="skipAll()">Skip all for now</button>
          }
          <button sbButton type="button" (click)="saved.set(true)">
            Continue
            <svg lucideArrowRight [size]="15" aria-hidden="true"></svg>
          </button>
        </footer>
      </section>
    </main>
  `,
})
export class PermissionsPage {
  protected readonly items = items;
  protected readonly states = signal<Record<PermissionId, PermissionState>>({
    notifications: "allowed",
    location: "pending",
    camera: "pending",
  });
  protected readonly saved = signal(false);
  protected readonly allowedCount = computed(
    () => Object.values(this.states()).filter((value) => value === "allowed").length,
  );

  protected setPermission(id: PermissionId, next: PermissionState) {
    this.saved.set(false);
    this.states.update((current) => ({ ...current, [id]: next }));
  }

  protected skipAll() {
    this.states.set({ notifications: "skipped", location: "skipped", camera: "skipped" });
    this.saved.set(true);
  }
}
