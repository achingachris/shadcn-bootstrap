import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbImage } from "@/components/ui/image";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbImage],
  host: { class: "d-contents" },
  template: `
    <section>
      <div class="px-7 pt-11 pb-5" style="max-width: 40rem">
        <p class="fg-3 small mb-2">June 12 · doors at 9</p>
        <h2 class="mb-3" style="font-size: clamp(2.5rem, 6vw, 4.5rem); letter-spacing: -0.05em; line-height: 0.95">
          14 Moi Avenue, Nairobi
        </h2>
        <p class="mb-0" style="max-width: 32rem">
          The hall is on the second floor. Lunch is in the courtyard. The nearest matatu stage is a three minute walk.
        </p>
      </div>
      <img
        sbImage
        fluid
        src="/placeholder.svg"
        alt="The block around the studio on Moi Avenue"
        class="w-100 object-fit-cover bg-1"
        style="aspect-ratio: 16 / 7; max-height: 22rem"
      />
    </section>
  `,
})
export class HomePage {}
