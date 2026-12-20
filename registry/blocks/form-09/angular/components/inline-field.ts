import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from "@angular/core";
import { LucideCheck, LucidePencil, LucideX } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";

// The React block defines this part in its page file; here it is a component of its own, as Angular needs.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-inline-field",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucidePencil, LucideX, SbButton, SbInput],
  host: { class: "d-contents" },
  template: `
    @if (!editing()) {
      <div class="d-flex align-items-center justify-content-between gap-3 py-3 border-bottom">
        <div>
          <p class="small fg-3 mb-1">{{ label() }}</p>
          <p class="mb-0 fw-medium">
            @if (value()) {
              {{ value() }}
            } @else {
              <span class="fg-3 fw-normal">Empty</span>
            }
          </p>
        </div>
        <button sbButton type="button" size="sm" variant="ghost" [attr.aria-label]="'Edit ' + label()" (click)="editing.set(true)">
          <svg lucidePencil [size]="14" aria-hidden="true"></svg>
        </button>
      </div>
    } @else {
      <div class="py-3 border-bottom">
        <p class="small fg-3 mb-2">{{ label() }}</p>
        <div class="d-flex align-items-center gap-2">
          <input
            #input
            sbInput
            [attr.aria-label]="label()"
            [value]="draft()"
            (input)="draft.set(input.value)"
            (keydown)="onKeydown($event)"
          />
          <button sbButton type="button" size="sm" aria-label="Save" (click)="commit()">
            <svg lucideCheck [size]="14" aria-hidden="true"></svg>
          </button>
          <button sbButton type="button" size="sm" variant="outline" aria-label="Cancel" (click)="cancel()">
            <svg lucideX [size]="14" aria-hidden="true"></svg>
          </button>
        </div>
        <p class="small fg-3 mb-0 mt-2">Enter to save · Escape to cancel</p>
      </div>
    }
  `,
})
export class InlineField {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  /** The trimmed draft, on Enter or Save. */
  readonly save = output<string>();

  protected readonly editing = signal(false);
  protected readonly draft = signal("");
  private readonly input = viewChild<string, ElementRef<HTMLInputElement>>("input", { read: ElementRef });
  private readonly injector = inject(Injector);

  constructor() {
    // On entering edit mode (or when the value changes while editing), start from the saved value and select it.
    effect(() => {
      if (!this.editing()) return;
      const value = this.value();
      untracked(() => this.draft.set(value));
      afterNextRender(
        () => {
          const el = this.input()?.nativeElement;
          el?.focus();
          el?.select();
        },
        { injector: this.injector },
      );
    });
  }

  protected commit() {
    this.save.emit(this.draft().trim());
    this.editing.set(false);
  }

  protected cancel() {
    this.draft.set(this.value());
    this.editing.set(false);
  }

  protected onKeydown(event: KeyboardEvent) {
    if (event.key === "Enter") {
      event.preventDefault();
      this.commit();
    }
    if (event.key === "Escape") {
      event.preventDefault();
      this.cancel();
    }
  }
}
