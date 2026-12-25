import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideImagePlus, LucideX } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbSelectImports } from "@/components/ui/select";
import { SbTextarea } from "@/components/ui/textarea";
import { SbImage } from "@/components/ui/image";

const LIMIT = 280;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-post-composer-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideImagePlus, LucideX, SbAvatarImports, SbButton, SbFieldImports, SbSelectImports, SbTextarea, SbImage],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 36rem">
      <form class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)" (submit)="submit($event)">
        <div class="d-flex gap-3">
          <sb-avatar><sb-avatar-fallback>YA</sb-avatar-fallback></sb-avatar>
          <div class="flex-grow-1 d-flex flex-column gap-3">
            <sb-field>
              <label sbFieldLabel for="post-body">Post</label>
              <textarea
                sbTextarea
                id="post-body"
                rows="4"
                [value]="text()"
                (input)="onText($event)"
                placeholder="What is happening?"
                aria-describedby="char-count"
              ></textarea>
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="audience">Audience</label>
              <sb-select [(value)]="audience">
                <button sbSelectTrigger id="audience" class="w-auto" data-bs-strategy="fixed">
                  <span sbSelectValue placeholder="Audience"></span>
                </button>
                <div sbSelectContent>
                  <button sbSelectItem value="everyone">Everyone</button>
                  <button sbSelectItem value="followers">Followers</button>
                  <button sbSelectItem value="circle">Close circle</button>
                </div>
              </sb-select>
            </sb-field>
            @if (media()) {
              <div class="position-relative">
                <img
                  sbImage
                  fluid
                  src="/placeholder.svg"
                  alt="Attached media preview"
                  class="w-100 border"
                  style="max-height: 12rem; object-fit: cover; border-radius: var(--radius)"
                />
                <button
                  sbButton
                  type="button"
                  size="icon-sm"
                  variant="secondary"
                  class="position-absolute top-0 end-0 m-2"
                  aria-label="Remove media"
                  (click)="media.set(false)"
                >
                  <svg lucideX [size]="14"></svg>
                </button>
              </div>
            }
          </div>
        </div>
        <div class="d-flex align-items-center justify-content-between gap-2 border-top pt-3">
          <button sbButton type="button" variant="ghost" size="sm" (click)="media.set(true)">
            <svg lucideImagePlus [size]="16" aria-hidden="true"></svg>
            Media
          </button>
          <div class="d-flex align-items-center gap-3">
            <span
              id="char-count"
              class="small"
              style="font-variant-numeric: tabular-nums"
              [style.color]="over() ? 'var(--destructive)' : 'var(--muted-foreground)'"
            >{{ remaining() }}</span>
            <button sbButton type="submit" [disabled]="!text().trim() || over()">Post</button>
          </div>
        </div>
      </form>
    </main>
  `,
})
export class PostComposerPage {
  protected readonly text = signal("");
  protected readonly audience = signal<string | undefined>("everyone");
  protected readonly media = signal(false);
  protected readonly remaining = computed(() => LIMIT - this.text().length);
  protected readonly over = computed(() => this.remaining() < 0);

  protected onText(event: Event) {
    this.text.set((event.target as HTMLTextAreaElement).value);
  }

  protected submit(event: Event) {
    event.preventDefault();
    if (!this.text().trim() || this.over()) return;
    this.text.set("");
    this.media.set(false);
  }
}
