import { ChangeDetectionStrategy, Component, signal, type WritableSignal } from "@angular/core";
import { LucideEye, LucideSave, LucideSend } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbSelectImports } from "@/components/ui/select";
import { SbSeparator } from "@/components/ui/separator";
import { SbTextarea } from "@/components/ui/textarea";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-cms-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideEye,
    LucideSave,
    LucideSend,
    SbBadge,
    SbButton,
    SbFieldImports,
    SbRow,
    SbCol,
    SbInput,
    SbSelectImports,
    SbSeparator,
    SbTextarea,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Content / Blog</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Entry editor</h1>
        </div>
        <div class="d-flex flex-wrap gap-2">
          <span sbBadge variant="outline">{{ saved() ? "Saved" : "Unsaved" }}</span>
          <button sbButton type="button" size="sm" variant="outline">
            <svg lucideEye [size]="14" aria-hidden="true"></svg>
            Preview
          </button>
          <button sbButton type="button" size="sm" variant="outline" [disabled]="saved()" (click)="saved.set(true)">
            <svg lucideSave [size]="14" aria-hidden="true"></svg>
            Save
          </button>
          <button sbButton type="button" size="sm" [disabled]="status() === 'Published'" (click)="publish()">
            <svg lucideSend [size]="14" aria-hidden="true"></svg>
            Publish
          </button>
        </div>
      </header>

      <div sbRow class="g-5">
        <div sbCol [lg]="8" class="d-flex flex-column gap-4">
          <sb-field>
            <label sbFieldLabel for="cms-title">Title</label>
            <input sbInput id="cms-title" [value]="title()" (input)="edit(title, $event)" />
          </sb-field>
          <sb-field>
            <label sbFieldLabel for="cms-slug">Slug</label>
            <input sbInput id="cms-slug" [value]="slug()" (input)="edit(slug, $event)" />
            <sb-field-description>Appears in the public URL.</sb-field-description>
          </sb-field>
          <sb-field>
            <label sbFieldLabel for="cms-summary">Summary</label>
            <textarea sbTextarea id="cms-summary" rows="3" [value]="summary()" (input)="edit(summary, $event)"></textarea>
          </sb-field>
          <sb-field>
            <label sbFieldLabel for="cms-body">Body</label>
            <textarea sbTextarea id="cms-body" rows="10" [value]="body()" (input)="edit(body, $event)"></textarea>
          </sb-field>
        </div>

        <div sbCol [lg]="4">
          <aside class="border p-4 d-flex flex-column gap-4" style="border-radius: var(--radius)">
            <h2 class="h6 mb-0">Publishing</h2>
            <sb-field>
              <label sbFieldLabel>Status</label>
              <sb-select [value]="status()" (valueChange)="onStatus($event)">
                <button sbSelectTrigger aria-label="Entry status" data-bs-strategy="fixed">
                  <span sbSelectValue placeholder="Choose status"></span>
                </button>
                <div sbSelectContent>
                  <button sbSelectItem value="Draft">Draft</button>
                  <button sbSelectItem value="In review">In review</button>
                  <button sbSelectItem value="Published">Published</button>
                </div>
              </sb-select>
            </sb-field>
            <sb-separator />
            <dl class="small mb-0 d-flex flex-column gap-2">
              <div class="d-flex justify-content-between gap-3">
                <dt class="fg-3 mb-0">Author</dt>
                <dd class="mb-0">Amara Osei</dd>
              </div>
              <div class="d-flex justify-content-between gap-3">
                <dt class="fg-3 mb-0">Updated</dt>
                <dd class="mb-0">{{ saved() ? "Just now" : "Editing" }}</dd>
              </div>
              <div class="d-flex justify-content-between gap-3">
                <dt class="fg-3 mb-0">Locale</dt>
                <dd class="mb-0">en-US</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </main>
  `,
})
export class CmsPage {
  protected readonly title = signal("Introducing the productivity blocks");
  protected readonly slug = signal("introducing-productivity-blocks");
  protected readonly summary = signal(
    "Nineteen React blocks covering tasks, time, notes, media, and ops tooling for shadcn-bootstrap.",
  );
  protected readonly body = signal(
    "This release fills the productivity category with focused demos: lists, editors, grids, and timelines that reuse the same Bootstrap 6 classes across frameworks.",
  );
  protected readonly status = signal("Draft");
  protected readonly saved = signal(true);

  protected edit(field: WritableSignal<string>, event: Event) {
    field.set((event.target as HTMLInputElement | HTMLTextAreaElement).value);
    this.saved.set(false);
  }

  protected onStatus(value: string | undefined) {
    if (value === undefined) return;
    this.status.set(value);
    this.saved.set(false);
  }

  protected publish() {
    this.status.set("Published");
    this.saved.set(true);
  }
}
