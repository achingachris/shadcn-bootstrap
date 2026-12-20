import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbAspectRatio } from "@/components/ui/aspect-ratio";
import { SbBadge } from "@/components/ui/badge";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbTabsImports } from "@/components/ui/tabs";
import { SbTypographyMuted } from "@/components/ui/typography";
import { SbImage } from "@/components/ui/image";

const panels = [
  {
    value: "overview",
    label: "Overview",
    title: "What ships in the kit",
    body: "A reading layout, a figure pattern, and the callouts you saw on the previous page. Nothing here needs a second stylesheet.",
    mediaAlt: "Overview diagram of the content kit",
  },
  {
    value: "media",
    label: "Media",
    title: "How images sit beside copy",
    body: "The media panel keeps a 16:9 frame so the tab height stays stable when you switch. Captions stay under the image, not over it.",
    mediaAlt: "Sample media frame for the content kit",
  },
  {
    value: "authors",
    label: "Authors",
    title: "Who edits the pages",
    body: "Two editors share the queue. One owns structure; the other owns the final read for tone and spelling.",
    mediaAlt: "Editorial desk for the content kit",
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-tabs-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAspectRatio, SbBadge, SbRow, SbCol, SbTabsImports, SbTypographyMuted, SbImage],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="mx-auto d-flex flex-column gap-5" style="max-width: 56rem">
        <header class="d-flex flex-column gap-2">
          <span sbBadge variant="outline" class="align-self-start">Content</span>
          <h1 class="h2 mb-0" style="letter-spacing: -0.03em">One topic, three panels</h1>
          <p sbTypographyMuted class="mb-0">
            Tabs keep related text and media on the same page without stacking three articles.
          </p>
        </header>

        <sb-tabs value="overview">
          <sb-tabs-list variant="line" aria-label="Content panels">
            @for (panel of panels; track panel.value) {
              <button sbTabsTrigger [value]="panel.value">{{ panel.label }}</button>
            }
          </sb-tabs-list>
          @for (panel of panels; track panel.value) {
            <sb-tabs-content [value]="panel.value" class="pt-5">
              <div sbRow [gutter]="5" class="align-items-start">
                <div sbCol [span]="12" [md]="6">
                  <h2 class="h4 mb-3">{{ panel.title }}</h2>
                  <p class="mb-0" style="max-width: 28rem">{{ panel.body }}</p>
                </div>
                <div sbCol [span]="12" [md]="6">
                  <sb-aspect-ratio [ratio]="16 / 9" class="border overflow-hidden bg-2">
                    <img sbImage fluid src="/placeholder.svg" [alt]="panel.mediaAlt" class="w-100 h-100 object-fit-cover" />
                  </sb-aspect-ratio>
                </div>
              </div>
            </sb-tabs-content>
          }
        </sb-tabs>
      </div>
    </section>
  `,
})
export class TabsPage {
  protected readonly panels = panels;
}
