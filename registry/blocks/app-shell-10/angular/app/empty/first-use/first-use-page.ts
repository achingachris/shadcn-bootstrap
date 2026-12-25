import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideFileText, LucidePlus, LucideUpload } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbEmptyImports } from "@/components/ui/empty";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-first-use-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideFileText, LucidePlus, LucideUpload, SbButton, SbEmptyImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7">
      <sb-empty class="border" style="max-width: 34rem">
        <sb-empty-header>
          <sb-empty-media variant="icon">
            <svg lucideFileText [size]="20" aria-hidden="true"></svg>
          </sb-empty-media>
          <sb-empty-title>No project briefs yet</sb-empty-title>
          <sb-empty-description>
            Start with one plain brief or import Markdown notes from your team. You can invite reviewers once the first
            draft is ready.
          </sb-empty-description>
        </sb-empty-header>
        <sb-empty-content>
          <div class="d-flex flex-wrap justify-content-center gap-2">
            <button sbButton type="button">
              <svg lucidePlus [size]="15" aria-hidden="true"></svg>
              Create first brief
            </button>
            <button sbButton type="button" variant="outline">
              <svg lucideUpload [size]="15" aria-hidden="true"></svg>
              Import Markdown
            </button>
          </div>
        </sb-empty-content>
      </sb-empty>
    </main>
  `,
})
export class FirstUsePage {}
