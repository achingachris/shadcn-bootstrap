import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import { SbButton } from "@/components/ui/button";
import { SbCodeBlockImports } from "@/components/ui/code-block";

const files = {
  "theme.css": [
    ":root {",
    "  --primary: light-dark(#18181b, #fafafa);",
    "  --radius: 0.5rem;",
    "}",
  ],
  "layout.tsx": [
    "import 'bootstrap/dist/css/bootstrap.min.css';",
    "import 'shadcn-bootstrap/dist/css/shadcn-bootstrap.css';",
    "",
    "export default function RootLayout({ children }) {",
    "  return <html lang=\"en\"><body>{children}</body></html>;",
    "}",
  ],
};

type FileName = keyof typeof files;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-code-block-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCodeBlockImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 56rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p class="fg-3 small mb-1">Snippet</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Code block with copy</h1>
        </div>
        <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)">
          @for (name of names; track name) {
            <button sbButton type="button" size="sm" [variant]="file() === name ? 'default' : 'ghost'" (click)="file.set(name)">
              {{ name }}
            </button>
          }
        </div>
      </header>

      <sb-code-block>
        <sb-code-block-header>
          <sb-code-block-title>{{ file() }}</sb-code-block-title>
          <sb-code-block-actions>
            <button sbCodeBlockCopyButton [value]="lines().join('\\n')"></button>
          </sb-code-block-actions>
        </sb-code-block-header>
        <pre sbCodeBlockContent lineNumbers>@for (line of lines(); track $index) {<span sbCodeBlockLine [variant]="$index === 1 ? 'highlighted' : 'default'">{{ line || " " }}</span>}</pre>
      </sb-code-block>
    </main>
  `,
})
export class CodeBlockPage {
  protected readonly names = Object.keys(files) as FileName[];
  protected readonly file = signal<FileName>("layout.tsx");
  protected readonly lines = computed(() => files[this.file()]);
}
