import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, signal, viewChild } from "@angular/core";
import { LucideEraser } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbTabsImports } from "@/components/ui/tabs";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-sign-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideEraser, SbButton, SbFieldImports, SbInput, SbTabsImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Sign the agreement</h1>
        <p class="fg-3 mb-0">Draw with a pointer, or type your name instead.</p>
      </header>

      <sb-tabs value="draw">
        <sb-tabs-list>
          <button sbTabsTrigger value="draw">Draw</button>
          <button sbTabsTrigger value="type">Type</button>
        </sb-tabs-list>
        <sb-tabs-content value="draw" class="d-flex flex-column gap-3 pt-3">
          <canvas
            #pad
            class="pad"
            aria-label="Signature pad"
            (pointerdown)="onPointerDown($event)"
            (pointermove)="onPointerMove($event)"
            (pointerup)="drawing = false"
          ></canvas>
          <button sbButton type="button" variant="outline" class="align-self-start" (click)="clear()">
            <svg lucideEraser [size]="14" aria-hidden="true"></svg>
            Clear
          </button>
        </sb-tabs-content>
        <sb-tabs-content value="type" class="d-flex flex-column gap-3 pt-3">
          <sb-field>
            <label sbFieldLabel for="typed-name">Full legal name</label>
            <input sbInput id="typed-name" autocomplete="name" [value]="typed()" (input)="onTyped($event)" />
          </sb-field>
          <div class="typed" aria-hidden="true">{{ typed() || "Your name" }}</div>
        </sb-tabs-content>
      </sb-tabs>

      <button sbButton type="button" class="align-self-start" [disabled]="!hasInk() && !typed().trim()" (click)="saved.set(true)">
        Apply signature
      </button>
      @if (saved()) {
        <p class="small mb-0" role="status">Signature applied to the document.</p>
      }
    </main>
  `,
  styles: `
    @layer custom {
      .pad {
        width: 100%;
        height: 12rem;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--background);
        touch-action: none;
        cursor: crosshair;
      }

      .typed {
        font-family: Georgia, "Times New Roman", serif;
        font-size: 2rem;
        min-height: 12rem;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        letter-spacing: 0.02em;
      }
    }
  `,
})
export class SignPage {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>("pad");
  protected drawing = false;
  protected readonly typed = signal("");
  protected readonly hasInk = signal(false);
  protected readonly saved = signal(false);

  constructor() {
    afterNextRender(() => {
      const el = this.canvas().nativeElement;
      const ratio = window.devicePixelRatio || 1;
      const rect = el.getBoundingClientRect();
      el.width = rect.width * ratio;
      el.height = rect.height * ratio;
      const ctx = el.getContext("2d");
      if (!ctx) return;
      ctx.scale(ratio, ratio);
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.strokeStyle = "currentColor";
    });
  }

  private point(event: PointerEvent) {
    const rect = this.canvas().nativeElement.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  protected onPointerDown(event: PointerEvent) {
    const ctx = this.canvas().nativeElement.getContext("2d");
    if (!ctx) return;
    this.drawing = true;
    const { x, y } = this.point(event);
    ctx.beginPath();
    ctx.moveTo(x, y);
    (event.currentTarget as HTMLCanvasElement).setPointerCapture(event.pointerId);
  }

  protected onPointerMove(event: PointerEvent) {
    if (!this.drawing) return;
    const ctx = this.canvas().nativeElement.getContext("2d");
    if (!ctx) return;
    const { x, y } = this.point(event);
    ctx.lineTo(x, y);
    ctx.stroke();
    this.hasInk.set(true);
  }

  protected clear() {
    const el = this.canvas().nativeElement;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, el.width, el.height);
    this.hasInk.set(false);
    this.saved.set(false);
  }

  protected onTyped(event: Event) {
    this.typed.set((event.target as HTMLInputElement).value);
    this.saved.set(false);
  }
}
