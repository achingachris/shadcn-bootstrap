import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbImage } from "@/components/ui/image";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-summer-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbRow, SbCol, SbImage],
  host: { class: "d-contents" },
  template: `
    <section class="border-bottom">
      <div sbRow class="g-0 align-items-stretch">
        <div sbCol [span]="12" [lg]="6" class="lg:order-2">
          <div class="h-100" style="min-block-size: 18rem">
            <img sbImage fluid src="/placeholder.svg" alt="" class="object-fit-cover w-100 h-100" style="min-block-size: 18rem" />
          </div>
        </div>
        <div sbCol [span]="12" [lg]="6" class="lg:order-1">
          <div
            class="h-100 d-flex flex-column justify-content-center gap-3 p-7 md:p-11"
            style="background: var(--foreground); color: var(--background)"
          >
            <p class="small mb-0 text-uppercase" style="letter-spacing: 0.08em; color: inherit; opacity: 0.7">Spring 2026</p>
            <h1 class="fs-3xl mb-0" style="letter-spacing: -0.04em; color: inherit">Soft layers</h1>
            <p class="mb-0" style="max-width: 28rem; color: inherit; opacity: 0.85">
              Light knits and washed cotton for cooler mornings and long afternoons.
            </p>
            <a
              sbButton
              href="#"
              class="align-self-start mt-2"
              style="--bs-btn-color: var(--foreground); --bs-btn-bg: var(--background); --bs-btn-border-color: var(--background); --bs-btn-hover-color: var(--background); --bs-btn-hover-bg: transparent; --bs-btn-hover-border-color: var(--background)"
            >
              Shop the collection
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class SummerPage {}
