import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucidePlus } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbChipImports } from "@/components/ui/chip";
import { SbInput } from "@/components/ui/input";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-tags-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, SbBadge, SbButton, SbChipImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 52rem">
      <header>
        <p class="fg-3 small mb-1">Taxonomy</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Badge and tag list</h1>
      </header>

      <section class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
        <h2 class="h6 mb-0">Editable tags</h2>
        <div class="d-flex flex-wrap gap-2">
          @for (tag of tags(); track tag) {
            <span sbChip variant="outline">
              {{ tag }}
              <button sbChipRemove [aria-label]="'Remove ' + tag" (click)="removeTag(tag)"></button>
            </span>
          }
        </div>
        <form (submit)="addTag($event)" class="d-flex flex-wrap gap-2 pt-2">
          <input
            #draftField
            sbInput
            [value]="draft()"
            (input)="draft.set(draftField.value)"
            placeholder="Add tag..."
            aria-label="New tag"
            style="max-width: 14rem"
          />
          <button sbButton type="submit" size="sm" variant="outline">
            <svg lucidePlus [size]="14" aria-hidden="true"></svg>
            Add tag
          </button>
        </form>
      </section>

      <section class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
        <h2 class="h6 mb-0">Status badges</h2>
        <div class="d-flex flex-wrap gap-2">
          <span sbBadge variant="default">Production</span>
          <span sbBadge variant="secondary">Verified</span>
          <span sbBadge variant="outline">Scheduled</span>
          <span sbBadge variant="destructive">Degraded</span>
        </div>
      </section>
    </main>
  `,
})
export class TagsPage {
  protected readonly tags = signal(["bootstrap-6", "tokens", "a11y", "rtl", "dark-mode", "registry"]);
  protected readonly draft = signal("");

  protected addTag(event: Event) {
    event.preventDefault();
    const clean = this.draft().trim().toLowerCase().replace(/\s+/g, "-");
    if (!clean || this.tags().includes(clean)) return;
    this.tags.update((prev) => [...prev, clean]);
    this.draft.set("");
  }

  protected removeTag(tag: string) {
    this.tags.update((prev) => prev.filter((item) => item !== tag));
  }
}
