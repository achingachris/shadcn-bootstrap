import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbButton } from "@/components/ui/button";

// The button's colors flip for the dark band: Bootstrap's own --bs-btn-* variables, set on the button.
const onDark = [
  "--bs-btn-color: var(--foreground)",
  "--bs-btn-bg: var(--background)",
  "--bs-btn-border-color: var(--background)",
  "--bs-btn-hover-color: var(--foreground)",
  "--bs-btn-hover-bg: var(--background)",
  "--bs-btn-hover-border-color: var(--background)",
].join("; ");

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-7" style="background: var(--foreground); color: var(--background)">
      <div class="d-flex flex-column md:flex-row align-items-start md:align-items-center justify-content-between gap-4">
        <h2 class="mb-0" style="color: inherit; letter-spacing: -0.03em; max-width: 28rem">
          Start the project you are already late on
        </h2>
        <button sbButton [style]="onDark">Start free</button>
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly onDark = onDark;
}
