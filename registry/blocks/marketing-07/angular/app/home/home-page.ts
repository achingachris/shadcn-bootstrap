import { ChangeDetectionStrategy, Component } from "@angular/core";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="d-flex min-vh-100 flex-column justify-content-end gap-4 px-7 py-11" style="max-width: 52rem">
      <blockquote
        class="mb-0"
        style="font-size: clamp(2.25rem, 5vw, 3.75rem); letter-spacing: -0.045em; line-height: 1.05; font-weight: 600"
      >
        The quiet version of the product is the one my team actually opens.
      </blockquote>
      <p class="mb-0">Elena Voss <span class="fg-3">Editor, Fieldnote</span></p>
    </section>
  `,
})
export class HomePage {}
