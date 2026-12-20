import { ChangeDetectionStrategy, Component, effect, signal } from "@angular/core";
import { LucideFile, LucideUpload, LucideX } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbProgress } from "@/components/ui/progress";

type UploadItem = {
  id: string;
  name: string;
  size: string;
  progress: number;
};

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-uploads-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideFile, LucideUpload, LucideX, SbButton, SbProgress],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Upload files</h1>
        <p class="fg-3 mb-0">Drop files here or browse. Progress fills per file.</p>
      </header>

      <div
        class="dropzone"
        [class.dropzone-active]="active()"
        (dragenter)="onDragEnter($event)"
        (dragover)="$event.preventDefault()"
        (dragleave)="active.set(false)"
        (drop)="onDrop($event)"
      >
        <svg lucideUpload [size]="20" class="mb-3" aria-hidden="true"></svg>
        <p class="mb-2 fw-medium">Drop files to upload</p>
        <p class="small fg-3 mb-3">PNG, JPG, PDF up to 10 MB</p>
        <button sbButton type="button" variant="outline" (click)="fileInput.click()">Browse files</button>
        <input #fileInput type="file" class="d-none" multiple (change)="onChange($event)" />
      </div>

      @if (items().length > 0) {
        <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
          @for (item of items(); track item.id) {
            <li class="border p-3" style="border-radius: var(--radius)">
              <div class="d-flex align-items-start gap-3 mb-2">
                <svg lucideFile [size]="16" class="mt-1 fg-3" aria-hidden="true"></svg>
                <div class="flex-grow-1">
                  <p class="mb-0 fw-medium text-truncate">{{ item.name }}</p>
                  <p class="small fg-3 mb-0">{{ item.size }} · {{ item.progress >= 100 ? "Complete" : item.progress + "%" }}</p>
                </div>
                <button
                  sbButton
                  type="button"
                  size="sm"
                  variant="ghost"
                  [attr.aria-label]="'Remove ' + item.name"
                  (click)="remove(item.id)"
                >
                  <svg lucideX [size]="14" aria-hidden="true"></svg>
                </button>
              </div>
              <sb-progress [value]="item.progress" [attr.aria-label]="item.name + ' upload progress'" />
            </li>
          }
        </ul>
      }
    </main>
  `,
  styles: `
    @layer custom {
      .dropzone {
        border: 1px dashed var(--border);
        border-radius: var(--radius);
        padding: 2.5rem 1.5rem;
        text-align: center;
        transition: border-color 150ms ease, background-color 150ms ease;
      }

      .dropzone-active {
        border-color: var(--foreground);
        background: var(--bg-1);
      }

      @media (prefers-reduced-motion: reduce) {
        .dropzone {
          transition: none;
        }
      }
    }
  `,
})
export class UploadsPage {
  protected readonly items = signal<UploadItem[]>([]);
  protected readonly active = signal(false);

  constructor() {
    // While a file is pending, step every pending file's progress; runs again on each change.
    effect((onCleanup) => {
      const pending = this.items().filter((item) => item.progress < 100);
      if (!pending.length) return;
      const timer = window.setInterval(() => {
        this.items.update((prev) =>
          prev.map((item) => (item.progress >= 100 ? item : { ...item, progress: Math.min(100, item.progress + 12) })),
        );
      }, 280);
      onCleanup(() => window.clearInterval(timer));
    });
  }

  private addFiles(files: FileList | null | undefined) {
    if (!files?.length) return;
    const next = Array.from(files).map((file, index) => ({
      id: `${file.name}-${Date.now()}-${index}`,
      name: file.name,
      size: formatSize(file.size),
      progress: 8,
    }));
    this.items.update((prev) => [...next, ...prev]);
  }

  protected onDragEnter(event: DragEvent) {
    event.preventDefault();
    this.active.set(true);
  }

  protected onDrop(event: DragEvent) {
    event.preventDefault();
    this.active.set(false);
    this.addFiles(event.dataTransfer?.files);
  }

  protected onChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.addFiles(input.files);
    input.value = "";
  }

  protected remove(id: string) {
    this.items.update((prev) => prev.filter((f) => f.id !== id));
  }
}
