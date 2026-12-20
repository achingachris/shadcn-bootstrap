import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbImage } from "@/components/ui/image";

const projects = [
  ["Harbor site", "2026", "A marketing site with one job: book a conversation.", "16 / 9"],
  ["Fieldnote app", "2025", "The letter, and the archive behind it.", "4 / 3"],
  ["Parcel tracking", "2025", "A status page a customer can read without an account.", "1 / 1"],
] as const;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbImage],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-4" style="letter-spacing: -0.03em">Recent work</h2>
      <div class="d-flex flex-column gap-5">
        @for (project of projects; track project[0]; let index = $index) {
          <a href="#" class="text-decoration-none fg-body" style="cursor: pointer">
            <img
              sbImage
              fluid
              src="/placeholder.svg"
              alt=""
              class="w-100 object-fit-cover bg-1 mb-3"
              [style.aspect-ratio]="project[3]"
              [style.max-height]="index === 0 ? '28rem' : '16rem'"
            />
            <span class="d-flex justify-content-between gap-3">
              <span class="h4 mb-0">{{ project[0] }}</span>
              <span class="fg-3">{{ project[1] }}</span>
            </span>
            <span class="d-block mt-1" style="max-width: 32rem">{{ project[2] }}</span>
          </a>
        }
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly projects = projects;
}
