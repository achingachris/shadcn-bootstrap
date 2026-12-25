import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideArrowLeft, LucideCheck, LucideEye, LucideSave, LucideShare2 } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";
import { SbTextarea } from "@/components/ui/textarea";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-editor-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowLeft, LucideCheck, LucideEye, LucideSave, LucideShare2, SbBadge, SbButton, SbInput, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <div class="min-vh-100 d-flex flex-column bg-body">
      <header class="px-4 py-3 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div class="d-flex align-items-center gap-3">
          <button sbButton type="button" variant="ghost" size="icon" aria-label="Back to projects">
            <svg lucideArrowLeft [size]="16" aria-hidden="true"></svg>
          </button>
          <div class="d-flex align-items-center gap-2">
            <span class="small fw-medium">Northwind / Briefs</span>
            <span sbBadge variant="outline">{{ saved() ? "Saved" : "Unsaved changes" }}</span>
          </div>
        </div>

        <div class="d-flex align-items-center gap-2">
          <button sbButton type="button" variant="outline" size="sm" (click)="preview.set(!preview())">
            <svg lucideEye [size]="14" aria-hidden="true"></svg>
            {{ preview() ? "Edit" : "Preview" }}
          </button>
          <button sbButton type="button" variant="outline" size="sm" (click)="saved.set(true)">
            @if (saved()) {
              <svg lucideCheck [size]="14" aria-hidden="true"></svg>
            } @else {
              <svg lucideSave [size]="14" aria-hidden="true"></svg>
            }
            {{ saved() ? "Saved" : "Save" }}
          </button>
          <button sbButton type="button" size="sm">
            <svg lucideShare2 [size]="14" aria-hidden="true"></svg>
            Publish
          </button>
        </div>
      </header>

      <main class="flex-grow-1 px-4 md:px-7 py-7 mx-auto w-100" style="max-width: 46rem">
        @if (preview()) {
          <article class="d-flex flex-column gap-4">
            <h1 class="h2 mb-0" style="letter-spacing: -0.04em">{{ title() }}</h1>
            <div style="white-space: pre-line; line-height: 1.75">{{ body() }}</div>
          </article>
        } @else {
          <div class="d-flex flex-column gap-4">
            <input
              sbInput
              aria-label="Document title"
              [value]="title()"
              (input)="onTitle($event)"
              class="border-0 shadow-none px-0 fw-semibold"
              style="font-size: clamp(1.75rem, 3.5vw, 2.25rem); letter-spacing: -0.04em"
            />
            <textarea
              sbTextarea
              aria-label="Document body"
              rows="12"
              [value]="body()"
              (input)="onBody($event)"
              class="border-0 shadow-none px-0"
              style="font-size: 1.0625rem; line-height: 1.7"
            ></textarea>
          </div>
        }
      </main>

      <footer class="px-4 py-2 border-top d-flex flex-wrap align-items-center justify-content-between gap-2 fg-3 small">
        <span style="font-variant-numeric: tabular-nums">{{ words() }} words · ~1 min read</span>
        <span>Markdown supported</span>
      </footer>
    </div>
  `,
})
export class EditorPage {
  protected readonly title = signal("Q3 Launch Brief: Guest Review Links");
  protected readonly body = signal(
    "Problem\nExternal clients need to review one project brief without creating a full workspace account.\n\nProposal\nIssue a signed link scoped to a single brief with an optional 14-day expiry. Reviewers leave inline comments with their name and email, and owners can revoke the link in one click.",
  );
  protected readonly preview = signal(false);
  protected readonly saved = signal(true);
  protected readonly words = computed(() => {
    const text = this.body().trim();
    return text ? text.split(/\s+/).length : 0;
  });

  protected onTitle(event: Event) {
    this.title.set((event.target as HTMLInputElement).value);
    this.saved.set(false);
  }

  protected onBody(event: Event) {
    this.body.set((event.target as HTMLTextAreaElement).value);
    this.saved.set(false);
  }
}
