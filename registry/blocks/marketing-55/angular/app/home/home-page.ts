import { ChangeDetectionStrategy, Component } from "@angular/core";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="stage" aria-label="The studio on a simple map">
      <span class="mark" aria-hidden="true"></span>
      <div class="address">
        <p class="fg-3 small mb-1">Weekdays, 9 to 5</p>
        <h2 class="h3 mb-2">14 Moi Avenue</h2>
        <p class="mb-0">Nairobi. Write before you come up. The door is on the side street.</p>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .stage {
        position: relative;
        min-height: 28rem;
        background-color: var(--muted);
        background-image:
          linear-gradient(var(--border) 1px, transparent 1px),
          linear-gradient(90deg, var(--border) 1px, transparent 1px);
        background-size: 2.5rem 2.5rem;
      }

      .mark {
        position: absolute;
        top: 38%;
        left: 64%;
        width: 0.85rem;
        height: 0.85rem;
        background: var(--foreground);
        border-radius: 999px;
        box-shadow: 0 0 0 8px color-mix(in oklch, var(--foreground) 18%, transparent);
      }

      .address {
        position: absolute;
        right: 1.5rem;
        bottom: 1.5rem;
        left: 1.5rem;
        max-width: 18rem;
        padding-top: 0.75rem;
        border-top: 1px solid var(--foreground);
      }
    }
  `,
})
export class HomePage {}
