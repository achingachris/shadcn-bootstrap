import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideUpload } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbSlider } from "@/components/ui/slider";
import { SbImage } from "@/components/ui/image";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-avatar-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideUpload, SbAvatarImports, SbButton, SbFieldImports, SbSlider, SbImage],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Profile photo</h1>
        <p class="fg-3 mb-0">Crop with the circle, then zoom before saving.</p>
      </header>

      <div class="stage">
        <img sbImage fluid [src]="src()" alt="" class="stage-image" [style.transform]="'scale(' + zoom() + ')'" />
        <div class="frame" aria-hidden="true"></div>
      </div>

      <sb-field>
        <label sbFieldLabel for="zoom">Zoom ({{ zoom().toFixed(1) }}x)</label>
        <sb-slider inputId="zoom" [min]="1" [max]="2" [step]="0.05" [value]="zoom()" (valueChange)="onZoom($event)" />
      </sb-field>

      <div class="d-flex align-items-center gap-3">
        <sb-avatar style="width: 3rem; height: 3rem">
          <img sbAvatarImage [src]="src()" alt="Preview" [style.transform]="'scale(' + zoom() + ')'" />
          <sb-avatar-fallback>AC</sb-avatar-fallback>
        </sb-avatar>
        <p class="small fg-3 mb-0">Live preview at avatar size.</p>
      </div>

      <div class="d-flex flex-wrap gap-2">
        <button sbButton type="button" variant="outline" (click)="fileInput.click()">
          <svg lucideUpload [size]="14" aria-hidden="true"></svg>
          Choose image
        </button>
        <button sbButton type="button" (click)="saved.set(true)">Save photo</button>
        <input #fileInput type="file" accept="image/*" class="d-none" (change)="onChange($event)" />
      </div>

      @if (saved()) {
        <p class="small mb-0" role="status">Photo saved for your profile.</p>
      }
    </main>
  `,
  styles: `
    @layer custom {
      .stage {
        position: relative;
        width: 100%;
        aspect-ratio: 1;
        max-width: 18rem;
        margin-inline: auto;
        overflow: hidden;
        border-radius: var(--radius);
        background: var(--bg-1);
        border: 1px solid var(--border);
      }

      .stage-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transform-origin: center;
      }

      .frame {
        pointer-events: none;
        position: absolute;
        inset: 12%;
        border-radius: 9999px;
        box-shadow: 0 0 0 9999px color-mix(in oklab, var(--background) 55%, transparent);
        border: 2px solid var(--background);
      }
    }
  `,
})
export class AvatarPage {
  protected readonly src = signal("/placeholder.svg");
  protected readonly zoom = signal(1.1);
  protected readonly saved = signal(false);

  protected onZoom(value: number | undefined) {
    if (value !== undefined) this.zoom.set(value);
  }

  protected onChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    this.src.set(url);
    this.saved.set(false);
  }
}
