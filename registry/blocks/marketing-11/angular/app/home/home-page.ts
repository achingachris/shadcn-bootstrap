import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbImageImports } from "@/components/ui/image";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbRow, SbCol, SbImageImports],
  host: { class: "d-contents" },
  template: `
    <section class="d-flex flex-column gap-8 px-7 py-11">
      @for (row of rows; track row.title) {
        <div sbRow [gutter]="5" class="align-items-center">
          <div sbCol [span]="12" [lg]="7" [class]="row.flip ? 'lg:order-2' : ''">
            <figure sbFigure class="mb-0">
              <img
                sbImage
                fluid
                src="/placeholder.svg"
                [alt]="row.alt"
                class="w-100 object-fit-cover bg-1"
                style="aspect-ratio: 16 / 10"
              />
              <figcaption sbFigureCaption class="fg-3 small mt-2">{{ row.alt }}</figcaption>
            </figure>
          </div>
          <div sbCol [span]="12" [lg]="5" [class]="row.flip ? 'lg:order-1' : ''">
            <h2 class="h1 mb-3" style="letter-spacing: -0.04em">{{ row.title }}</h2>
            <p class="mb-0" style="font-size: 1.125rem; line-height: 1.5">{{ row.body }}</p>
          </div>
        </div>
      }
    </section>
  `,
})
export class HomePage {
  protected readonly rows = [
    { title: "Write it once", body: "The brief lives on the project. People comment on the line, not in a side thread.", alt: "A brief with three comments in the margin", flip: false },
    { title: "Review it in the open", body: "The reviewer sees the change and the reason. Approval is a button, and the record stays.", alt: "A review with an approval at the top", flip: true },
    { title: "Ship the quiet version", body: "What went out, who signed it, and what is next. The week closes without a meeting.", alt: "A weekly note listing what shipped", flip: false },
  ];
}
