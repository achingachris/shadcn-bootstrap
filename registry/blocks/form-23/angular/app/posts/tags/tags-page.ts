import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbChipImports } from "@/components/ui/chip";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

const suggestions = ["forms", "accessibility", "bootstrap", "charts", "blocks", "theming", "react", "vue"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-tags-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbChipImports, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Tags</h1>
        <p class="fg-3 mb-0">Add from suggestions or type a new tag and press Enter.</p>
      </header>

      <sb-field>
        <label sbFieldLabel for="tag-input">Post tags</label>
        <div class="border p-2 d-flex flex-wrap align-items-center gap-2" style="border-radius: var(--radius)">
          @for (tag of tags(); track tag) {
            <span sbChip variant="outline">
              {{ tag }}
              <button sbChipRemove [aria-label]="'Remove ' + tag" (click)="remove(tag)"></button>
            </span>
          }
          <input
            sbInput
            id="tag-input"
            class="border-0 shadow-none flex-grow-1"
            style="min-width: 8rem; width: auto"
            [value]="draft()"
            [placeholder]="tags().length ? 'Add another' : 'Add a tag'"
            (input)="draft.set(valueOf($event))"
            (keydown)="onKeyDown($event)"
          />
        </div>
        <sb-field-description>Enter adds · Backspace removes the last tag.</sb-field-description>
      </sb-field>

      @if (available().length > 0) {
        <section>
          <h2 class="h6 mb-2">Suggestions</h2>
          <div class="d-flex flex-wrap gap-2">
            @for (tag of available(); track tag) {
              <button sbChip variant="outline" [pressed]="false" (pressedChange)="add(tag)">{{ tag }}</button>
            }
          </div>
        </section>
      }
    </main>
  `,
})
export class TagsPage {
  protected readonly tags = signal(["forms", "accessibility"]);
  protected readonly draft = signal("");

  protected readonly available = computed(() =>
    suggestions.filter(
      (tag) =>
        !this.tags().includes(tag) &&
        (!this.draft().trim() || tag.toLowerCase().includes(this.draft().trim().toLowerCase())),
    ),
  );

  protected add(tag: string) {
    const next = tag.trim().toLowerCase();
    if (!next || this.tags().includes(next)) return;
    this.tags.update((prev) => [...prev, next]);
    this.draft.set("");
  }

  protected remove(tag: string) {
    this.tags.update((prev) => prev.filter((t) => t !== tag));
  }

  protected onKeyDown(event: KeyboardEvent) {
    if (event.key === "Enter") {
      event.preventDefault();
      this.add(this.draft());
    }
    if (event.key === "Backspace" && !this.draft() && this.tags().length) {
      this.tags.update((prev) => prev.slice(0, -1));
    }
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
