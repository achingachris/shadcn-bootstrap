import { ChangeDetectionStrategy, Component } from "@angular/core";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="d-flex flex-column gap-5 px-7 py-11">
      <div>
        <p class="fg-3 small mb-2">Write to us</p>
        <a
          href="mailto:hello@acme.com"
          class="fg-body text-decoration-none"
          style="font-size: clamp(2.25rem, 6vw, 4.5rem); font-weight: 500; letter-spacing: -0.05em; line-height: 1"
        >
          hello@acme.com
        </a>
      </div>
      <dl class="d-flex flex-column sm:flex-row gap-4 mb-0 border-top pt-4">
        <div>
          <dt class="fg-3 small">Phone</dt>
          <dd class="mb-0">
            <a href="tel:+254200000000">+254 20 000 0000</a>
          </dd>
        </div>
        <div>
          <dt class="fg-3 small">Studio</dt>
          <dd class="mb-0">14 Moi Avenue, Nairobi</dd>
        </div>
      </dl>
    </section>
  `,
})
export class HomePage {}
