import { ChangeDetectionStrategy, Component, computed, effect, signal } from "@angular/core";
import { LucideMic, LucideMicOff, LucidePhone, LucidePhoneOff } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";

type Phase = "incoming" | "active" | "ended";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-voice-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideMic, LucideMicOff, LucidePhone, LucidePhoneOff, SbAvatarImports, SbButton],
  host: { class: "d-contents" },
  template: `
    <main
      class="p-4 md:p-7 mx-auto d-flex flex-column align-items-center justify-content-center gap-4 text-center"
      style="max-width: 24rem; min-height: 28rem"
    >
      <sb-avatar style="width: 5rem; height: 5rem">
        <sb-avatar-fallback style="font-size: 1.5rem">ML</sb-avatar-fallback>
      </sb-avatar>
      <div>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Mei Lin</h1>
        <p class="fg-3 mb-0">{{ status() }}</p>
      </div>

      @if (phase() === "incoming") {
        <div class="d-flex gap-3">
          <button sbButton type="button" variant="destructive" size="lg" aria-label="Decline" (click)="phase.set('ended')">
            <svg lucidePhoneOff [size]="18" aria-hidden="true"></svg>
            Decline
          </button>
          <button sbButton type="button" size="lg" aria-label="Accept" (click)="accept()">
            <svg lucidePhone [size]="18" aria-hidden="true"></svg>
            Accept
          </button>
        </div>
      }

      @if (phase() === "active") {
        <div class="d-flex gap-3">
          <button
            sbButton
            type="button"
            variant="outline"
            size="icon"
            [attr.aria-pressed]="muted()"
            [attr.aria-label]="muted() ? 'Unmute' : 'Mute'"
            (click)="muted.set(!muted())"
          >
            @if (muted()) {
              <svg lucideMicOff [size]="18"></svg>
            } @else {
              <svg lucideMic [size]="18"></svg>
            }
          </button>
          <button sbButton type="button" variant="destructive" size="icon" aria-label="End call" (click)="phase.set('ended')">
            <svg lucidePhoneOff [size]="18"></svg>
          </button>
        </div>
      }

      @if (phase() === "ended") {
        <div class="d-flex flex-column gap-2">
          <p class="fg-3 small mb-0">Duration {{ clock() === "00:00" ? "0:00" : clock() }}</p>
          <button sbButton type="button" (click)="reset()">Simulate another call</button>
        </div>
      }
    </main>
  `,
})
export class VoicePage {
  protected readonly phase = signal<Phase>("incoming");
  protected readonly muted = signal(false);
  protected readonly seconds = signal(0);
  protected readonly clock = computed(() => {
    const seconds = this.seconds();
    return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  });
  protected readonly status = computed(() => {
    const phase = this.phase();
    return phase === "incoming" ? "Incoming voice call" : phase === "active" ? this.clock() : "Call ended";
  });

  constructor() {
    // The call clock ticks only while the call is active; the effect's cleanup stops it.
    effect((onCleanup) => {
      if (this.phase() !== "active") return;
      const id = window.setInterval(() => this.seconds.update((s) => s + 1), 1000);
      onCleanup(() => window.clearInterval(id));
    });
  }

  protected accept() {
    this.phase.set("active");
    this.seconds.set(0);
  }

  protected reset() {
    this.phase.set("incoming");
    this.seconds.set(0);
    this.muted.set(false);
  }
}
