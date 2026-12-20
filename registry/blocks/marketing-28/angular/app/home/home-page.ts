import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbImage } from "@/components/ui/image";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbImage],
  host: { class: "d-contents" },
  template: `
    <section class="d-grid" style="grid-template-columns: 1fr">
      <div class="d-grid lg:grid-cols-2">
        <img
          sbImage
          fluid
          src="/placeholder.svg"
          alt="A sample project with three open tasks"
          class="w-100 h-100 object-fit-cover bg-1"
          style="min-height: 18rem"
        />
        <div class="d-flex flex-column align-items-start justify-content-center gap-3 p-5" style="background: var(--muted)">
          <h2 class="mb-0" style="letter-spacing: -0.03em">See a project before you make one</h2>
          <p class="mb-0" style="max-width: 26rem">
            The sample is the redesign we use ourselves. Open it, click around, and leave when you have seen enough.
          </p>
          <button sbButton>Open the sample</button>
        </div>
      </div>
    </section>
  `,
})
export class HomePage {}
