import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideImagePlus, LucideStar, LucideX } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbTextarea } from "@/components/ui/textarea";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-new-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideImagePlus, LucideStar, LucideX, SbButton, SbFieldImports, SbInput, SbTextarea],
  host: { class: "d-contents" },
  template: `
    @if (sent()) {
      <main class="p-4 md:p-7 mx-auto" style="max-width: 32rem">
        <div class="border-top pt-4 d-flex flex-column gap-3">
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Thanks for the review</h1>
          <p class="fg-3 mb-0">It will appear on the product page after a short check.</p>
          <button sbButton type="button" variant="outline" class="align-self-start" (click)="sent.set(false)">
            Write another
          </button>
        </div>
      </main>
    } @else {
      <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
        <header class="border-bottom pb-4">
          <p class="fg-3 small mb-1">Boxy linen shirt</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Write a review</h1>
        </header>

        <form class="d-flex flex-column gap-4" (submit)="onSubmit($event)">
          <sb-field>
            <label sbFieldLabel id="rating-label">Rating</label>
            <div class="d-flex gap-1" role="radiogroup" aria-labelledby="rating-label">
              @for (value of starValues; track value) {
                <button
                  type="button"
                  role="radio"
                  [attr.aria-checked]="rating() === value"
                  [attr.aria-label]="value + (value === 1 ? ' star' : ' stars')"
                  class="btn btn-text p-1"
                  (mouseenter)="hover.set(value)"
                  (mouseleave)="hover.set(0)"
                  (focus)="hover.set(value)"
                  (blur)="hover.set(0)"
                  (click)="rating.set(value)"
                >
                  <svg lucideStar [size]="22" [attr.fill]="(hover() || rating()) >= value ? 'currentColor' : 'none'" aria-hidden="true"></svg>
                </button>
              }
            </div>
            @if (rating() === 0) {
              <sb-field-description>Select a star rating to continue.</sb-field-description>
            }
          </sb-field>

          <sb-field-group>
            <sb-field>
              <label sbFieldLabel for="review-title">Title</label>
              <input sbInput id="review-title" name="title" required maxlength="80" placeholder="Sum it up in a few words" />
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="review-body">Review</label>
              <textarea sbTextarea id="review-body" name="body" required rows="5" placeholder="Fit, fabric, and how you wear it"></textarea>
            </sb-field>
          </sb-field-group>

          <sb-field>
            <label sbFieldLabel>Photos</label>
            <sb-field-description>Optional. Up to 3 images.</sb-field-description>
            <!-- The Add photo button opens it, so it stays out of the tab order and the accessibility tree. -->
            <input
              #fileInput
              type="file"
              accept="image/*"
              multiple
              class="visually-hidden"
              tabindex="-1"
              aria-hidden="true"
              (change)="onFileChange($event)"
            />
            <div class="d-flex flex-wrap gap-2 mt-2">
              @for (name of photos(); track name) {
                <div class="border d-flex align-items-center gap-2 px-2 py-1 small">
                  <span class="text-truncate" style="max-inline-size: 8rem">{{ name }}</span>
                  <button type="button" class="btn btn-text p-0" [attr.aria-label]="'Remove ' + name" (click)="removePhoto(name)">
                    <svg lucideX [size]="14" aria-hidden="true"></svg>
                  </button>
                </div>
              }
              @if (photos().length < 3) {
                <button sbButton type="button" variant="outline" size="sm" (click)="fileInput.click()">
                  <svg lucideImagePlus [size]="14" aria-hidden="true"></svg>
                  Add photo
                </button>
              }
            </div>
          </sb-field>

          <button sbButton type="submit" [disabled]="rating() === 0" class="align-self-start">Submit review</button>
        </form>
      </main>
    }
  `,
})
export class NewPage {
  protected readonly starValues = [1, 2, 3, 4, 5];
  protected readonly rating = signal(0);
  protected readonly hover = signal(0);
  protected readonly photos = signal<string[]>([]);
  protected readonly sent = signal(false);

  protected onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const files = input.files;
    if (files) {
      const next = Array.from(files)
        .slice(0, Math.max(0, 3 - this.photos().length))
        .map((file) => file.name);
      this.photos.update((prev) => [...prev, ...next]);
    }
    input.value = "";
  }

  protected removePhoto(name: string) {
    this.photos.update((prev) => prev.filter((item) => item !== name));
  }

  protected onSubmit(event: Event) {
    event.preventDefault();
    if (this.rating() === 0) return;
    this.sent.set(true);
  }
}
