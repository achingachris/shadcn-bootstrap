import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCol, SbRow } from "@/components/ui/grid";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow [gutter]="5" class="align-items-center">
        <div sbCol [span]="12" [lg]="6">
          <h2 class="mb-3" style="font-size: clamp(2rem, 4vw, 3rem); letter-spacing: -0.04em">
            Approve it from the phone.
          </h2>
          <p class="mb-4" style="max-width: 26rem">
            The project on the desk stays in step. The review is the same screen, smaller.
          </p>
          <div class="d-flex flex-column gap-2" style="max-width: 16rem">
            <a href="#" class="btn" style="cursor: pointer">Download on the App Store</a>
            <a href="#" class="btn btn-outline" style="cursor: pointer">Get it on Google Play</a>
          </div>
        </div>
        <div sbCol [span]="12" [lg]="6" class="d-flex lg:justify-content-end">
          <div
            class="border p-3"
            style="width: 16rem; border-radius: 2rem; background: var(--foreground); color: var(--background)"
          >
            <div
              class="d-flex flex-column gap-3 p-3"
              style="min-height: 22rem; border-radius: 1.4rem; background: var(--background); color: var(--foreground)"
            >
              <p class="small mb-0" style="opacity: 0.6">Waiting on you</p>
              <p class="h5 mb-0">Approve the homepage</p>
              <p class="small mb-0">Website redesign · Northwind</p>
              <div class="mt-auto d-flex gap-2">
                <span class="btn btn-sm flex-grow-1">Approve</span>
                <span class="btn btn-outline btn-sm flex-grow-1">Later</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HomePage {}
