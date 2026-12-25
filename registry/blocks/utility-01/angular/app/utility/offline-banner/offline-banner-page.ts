import { ChangeDetectionStrategy, Component, effect, signal } from "@angular/core";
import { LucideWifi, LucideWifiOff } from "@lucide/angular";
import { SbAlertImports } from "@/components/ui/alert";
import { SbButton } from "@/components/ui/button";

type NetState = "offline" | "reconnecting" | "online";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-offline-banner-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideWifi, LucideWifiOff, SbAlertImports, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-4" style="max-width: 42rem">
      <header>
        <p class="fg-3 small mb-1">Connectivity</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Offline banner</h1>
        <p class="fg-3 mb-0">Surface lost connectivity, then confirm when the session returns.</p>
      </header>

      @if (state() === "offline") {
        <sb-alert variant="destructive">
          <sb-alert-title class="d-flex align-items-center gap-2">
            <svg lucideWifiOff [size]="16" aria-hidden="true"></svg>
            You are offline
          </sb-alert-title>
          <sb-alert-description>
            Changes stay on this device until a connection returns. Cached pages remain readable.
          </sb-alert-description>
        </sb-alert>
      }

      @if (state() === "reconnecting") {
        <sb-alert>
          <sb-alert-title class="d-flex align-items-center gap-2">
            <svg lucideWifi [size]="16" aria-hidden="true"></svg>
            Reconnecting
          </sb-alert-title>
          <sb-alert-description>Checking the network and syncing queued edits.</sb-alert-description>
        </sb-alert>
      }

      @if (state() === "online") {
        <sb-alert>
          <sb-alert-title class="d-flex align-items-center gap-2">
            <svg lucideWifi [size]="16" aria-hidden="true"></svg>
            Back online
          </sb-alert-title>
          <sb-alert-description>Connection restored. Queued changes finished syncing.</sb-alert-description>
        </sb-alert>
      }

      <div class="border-top pt-4 d-flex flex-wrap gap-2">
        <button sbButton type="button" variant="outline" (click)="state.set('offline')">Simulate offline</button>
        <button
          sbButton
          type="button"
          [disabled]="state() === 'reconnecting' || state() === 'online'"
          (click)="state.set('reconnecting')"
        >
          Reconnect
        </button>
        <button sbButton type="button" variant="ghost" (click)="state.set('offline')">Reset</button>
      </div>

      <section class="border rounded-4 p-4">
        <h2 class="h5 mb-2">Draft brief</h2>
        <p class="fg-3 small mb-0">
          Local content stays available while offline so the page does not feel empty.
        </p>
      </section>
    </main>
  `,
})
export class OfflineBannerPage {
  protected readonly state = signal<NetState>("offline");

  constructor() {
    // Reconnecting settles to online after a short delay, as a real network check would.
    effect((onCleanup) => {
      if (this.state() !== "reconnecting") return;
      const timer = window.setTimeout(() => this.state.set("online"), 1200);
      onCleanup(() => window.clearTimeout(timer));
    });
  }
}
