import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from "@angular/core";
import { SbAvatarImports } from "@/components/ui/avatar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAvatarImports],
  host: { class: "d-contents" },
  template: `
    <section class="d-flex flex-column align-items-start gap-4 px-7 py-11">
      <p
        class="mb-0 fw-semibold"
        style="font-size: clamp(3.5rem, 10vw, 6.5rem); letter-spacing: -0.06em; line-height: 0.9; font-variant-numeric: tabular-nums"
      >
        {{ label() }}
      </p>
      <div class="d-flex flex-wrap align-items-center gap-3">
        <sb-avatar-group>
          <sb-avatar size="sm"><sb-avatar-fallback>AO</sb-avatar-fallback></sb-avatar>
          <sb-avatar size="sm"><sb-avatar-fallback>JK</sb-avatar-fallback></sb-avatar>
          <sb-avatar size="sm"><sb-avatar-fallback>ML</sb-avatar-fallback></sb-avatar>
        </sb-avatar-group>
        <p class="mb-0" style="max-width: 18rem">teams opened a project this month. The count moves as they do.</p>
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly teams = signal(12480);
  protected readonly label = computed(() => this.teams().toLocaleString("en-US"));

  constructor() {
    // Browser only: the count starts climbing once the page is in the browser, unless the reader asked for less motion.
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const id = window.setInterval(() => this.teams.update((value) => value + 1), 1600);
      destroyRef.onDestroy(() => window.clearInterval(id));
    });
  }
}
