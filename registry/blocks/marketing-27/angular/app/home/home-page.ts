import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbButton } from "@/components/ui/button";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton],
  host: { class: "d-contents" },
  template: `
    <section class="d-flex flex-column lg:flex-row align-items-start justify-content-between gap-4 px-7 py-11 border-top border-bottom">
      <div style="max-width: 28rem">
        <h2 class="h3 mb-2">Bring the team when the first project is real</h2>
        <p class="mb-0">Starter is free for three people. The team plan is twelve dollars a person, and guests stay on one project.</p>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <button sbButton>Start a team</button>
        <button sbButton variant="outline">Read the docs</button>
      </div>
    </section>
  `,
})
export class HomePage {}
