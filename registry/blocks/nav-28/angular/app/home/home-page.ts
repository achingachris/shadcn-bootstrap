import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbScrollspyImports } from "@/components/ui/scrollspy";

const sections = [
  { id: "overview", title: "Overview", depth: 1 as const, body: "What the guide covers, and who it is for." },
  { id: "install", title: "Install", depth: 1 as const, body: "Add the package, then the stylesheet, then Bootstrap's JavaScript on the client." },
  { id: "tokens", title: "Tokens", depth: 2 as const, body: "Colors, radius, and type come from one theme file." },
  { id: "components", title: "Components", depth: 1 as const, body: "Each component is markup you own. The CSS is shared." },
  { id: "blocks", title: "Blocks", depth: 1 as const, body: "Page layouts built from those components. Copy one and change it." },
];

// [smoothScroll] and [topMargin] are bound rather than written as attributes, so they only set the
// directive's options and leave no stray attributes on the <nav>.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbScrollspyImports],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex">
      <article class="flex-grow-1 px-7 py-6" style="max-width: 42rem">
        <h1 class="h3 mb-4">Getting started</h1>
        @for (section of sections; track section.id) {
          <section [id]="section.id" class="section">
            <h2 [class]="section.depth === 2 ? 'h5' : 'h4'">{{ section.title }}</h2>
            <p class="fg-3" style="max-width: 36rem">{{ section.body }}</p>
          </section>
        }
      </article>
      <aside class="d-none lg:d-block position-sticky top-0 align-self-start p-6" style="width: 16rem">
        <nav sbScrollspy aria-label="On this page" [smoothScroll]="true" [topMargin]="'24px'">
          <p sbScrollspyTitle>On this page</p>
          @for (section of sections; track section.id) {
            <a sbScrollspyLink [href]="'#' + section.id" [depth]="section.depth">{{ section.title }}</a>
          }
        </nav>
      </aside>
    </div>
  `,
  styles: `
    @layer custom {
      .section {
        min-height: 70vh;
        scroll-margin-top: 1.5rem;
      }
    }
  `,
})
export class HomePage {
  protected readonly sections = sections;
}
