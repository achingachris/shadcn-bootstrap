import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideMic, LucideMicOff, LucideMonitorUp, LucidePhoneOff, LucideVideo, LucideVideoOff } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

const people: { id: string; name: string; initials: string; self?: boolean }[] = [
  { id: "1", name: "You", initials: "YA", self: true },
  { id: "2", name: "Mei Lin", initials: "ML" },
  { id: "3", name: "Samir", initials: "SR" },
  { id: "4", name: "Elena", initials: "EV" },
  { id: "5", name: "Jon", initials: "JP" },
  { id: "6", name: "Amina", initials: "AK" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-video-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideMic, LucideMicOff, LucideMonitorUp, LucidePhoneOff, LucideVideo, LucideVideoOff, SbAvatarImports, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    @if (ended()) {
      <main class="p-7 d-flex flex-column align-items-center justify-content-center gap-3" style="min-height: 28rem">
        <h1 class="h3 mb-0">Call ended</h1>
        <p class="fg-3 mb-0">You were in Design critique for 24 minutes.</p>
        <button sbButton type="button" (click)="ended.set(false)">Rejoin</button>
      </main>
    } @else {
      <main class="p-4 md:p-7">
        <div class="stage">
          <div>
            <div class="px-3 pt-3 d-flex align-items-center justify-content-between" style="color: inherit">
              <div>
                <h1 class="h6 mb-0" style="color: inherit">Design critique</h1>
                <p class="small mb-0" style="color: inherit; opacity: 0.7">24:18</p>
              </div>
              @if (sharing()) {
                <span sbBadge style="color: inherit; border-color: currentColor">Sharing screen</span>
              }
            </div>
            <div class="participants" role="list" aria-label="Participants">
              @for (p of people; track p.id) {
                <div class="tile" role="listitem" [attr.aria-label]="p.name">
                  <div class="d-flex flex-column align-items-center gap-2" style="color: inherit">
                    <sb-avatar>
                      <sb-avatar-fallback>{{ p.initials }}</sb-avatar-fallback>
                    </sb-avatar>
                    <span class="small" style="color: inherit">{{ p.name }}{{ p.self && !cam() ? " · camera off" : "" }}{{ p.self && !mic() ? " · muted" : "" }}</span>
                  </div>
                </div>
              }
            </div>
          </div>
          <div class="controls">
            <button
              sbButton
              type="button"
              size="icon"
              variant="outline"
              [attr.aria-pressed]="!mic()"
              [attr.aria-label]="mic() ? 'Mute microphone' : 'Unmute microphone'"
              [style]="onStage"
              (click)="mic.set(!mic())"
            >
              @if (mic()) {
                <svg lucideMic [size]="18"></svg>
              } @else {
                <svg lucideMicOff [size]="18"></svg>
              }
            </button>
            <button
              sbButton
              type="button"
              size="icon"
              variant="outline"
              [attr.aria-pressed]="!cam()"
              [attr.aria-label]="cam() ? 'Turn camera off' : 'Turn camera on'"
              [style]="onStage"
              (click)="cam.set(!cam())"
            >
              @if (cam()) {
                <svg lucideVideo [size]="18"></svg>
              } @else {
                <svg lucideVideoOff [size]="18"></svg>
              }
            </button>
            <button
              sbButton
              type="button"
              size="icon"
              variant="outline"
              [attr.aria-pressed]="sharing()"
              aria-label="Share screen"
              [style]="onStage"
              (click)="sharing.set(!sharing())"
            >
              <svg lucideMonitorUp [size]="18"></svg>
            </button>
            <button sbButton type="button" size="icon" variant="destructive" aria-label="Leave call" (click)="ended.set(true)">
              <svg lucidePhoneOff [size]="18"></svg>
            </button>
          </div>
        </div>
      </main>
    }
  `,
  styles: `
    @layer custom {
      .stage {
        min-height: 28rem;
        background: var(--foreground);
        color: var(--background);
        border-radius: var(--radius);
        display: grid;
        grid-template-rows: 1fr auto;
        overflow: hidden;
      }

      /* React's module calls this .grid; renamed here, since Bootstrap's own .grid would apply too. */
      .participants {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.5rem;
        padding: 0.75rem;
      }

      .tile {
        background: color-mix(in oklab, var(--background) 12%, transparent);
        border-radius: calc(var(--radius) - 2px);
        min-height: 8rem;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
      }

      .controls {
        display: flex;
        justify-content: center;
        gap: 0.5rem;
        padding: 0.75rem;
        background: color-mix(in oklab, var(--background) 8%, transparent);
      }

      @media (min-width: 768px) {
        .participants {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
    }
  `,
})
export class VideoPage {
  protected readonly people = people;
  // Outline buttons drawn light on the dark stage.
  protected readonly onStage = {
    "--bs-btn-color": "var(--background)",
    "--bs-btn-bg": "transparent",
    "--bs-btn-border-color": "color-mix(in oklab, var(--background) 40%, transparent)",
    "--bs-btn-hover-color": "var(--background)",
    "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 12%, transparent)",
    "--bs-btn-hover-border-color": "var(--background)",
  };
  protected readonly mic = signal(true);
  protected readonly cam = signal(true);
  protected readonly sharing = signal(false);
  protected readonly ended = signal(false);
}
