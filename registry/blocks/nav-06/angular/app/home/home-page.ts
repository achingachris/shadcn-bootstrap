import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SiteHeader } from "@/components/site-header";

const sections = [
  { id: "overview", title: "Overview", body: "The bar stays at the top and blurs what scrolls underneath it." },
  { id: "pricing", title: "Pricing", body: "Scroll this page. The links, the brand, and the actions stay put." },
  { id: "docs", title: "Docs", body: "Sticky is a prop on the navbar. The page does not listen for scroll." },
  { id: "blog", title: "Blog", body: "On a narrow navbar the links still move into a drawer." },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SiteHeader],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column">
      <app-site-header />
      <main>
        @for (section of sections; track section.id) {
          <section [id]="section.id" class="d-flex flex-column gap-3 p-7" style="min-height: 70vh">
            <h1 class="h3 mb-0">{{ section.title }}</h1>
            <p class="fg-3 mb-0" style="max-width: 36rem">{{ section.body }}</p>
            <div class="bg-1 rounded-7 flex-grow-1"></div>
          </section>
        }
      </main>
    </div>
  `,
})
export class HomePage {
  protected readonly sections = sections;
}
