import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbTextarea } from "@/components/ui/textarea";

type Part = { text: string; bold: boolean };
type Block =
  | { key: string; kind: "ul"; items: string[] }
  | { key: string; kind: "h2"; text: string }
  | { key: string; kind: "h3"; text: string }
  | { key: string; kind: "spacer" }
  | { key: string; kind: "p"; parts: Part[] };

// A small Markdown subset: # and ## headings, - lists, **bold** and blank lines.
function renderMarkdown(source: string) {
  const lines = source.split("\n");
  const blocks: Block[] = [];
  let list: string[] = [];

  const flushList = () => {
    if (!list.length) return;
    blocks.push({ key: `ul-${blocks.length}`, kind: "ul", items: list });
    list = [];
  };

  lines.forEach((line, index) => {
    if (line.startsWith("- ")) {
      list.push(line.slice(2));
      return;
    }
    flushList();
    if (line.startsWith("# ")) {
      blocks.push({ key: String(index), kind: "h2", text: line.slice(2) });
      return;
    }
    if (line.startsWith("## ")) {
      blocks.push({ key: String(index), kind: "h3", text: line.slice(3) });
      return;
    }
    if (!line.trim()) {
      blocks.push({ key: String(index), kind: "spacer" });
      return;
    }
    const parts = line
      .split(/(\*\*[^*]+\*\*)/g)
      .map((part) =>
        part.startsWith("**") && part.endsWith("**") ? { text: part.slice(2, -2), bold: true } : { text: part, bold: false },
      );
    blocks.push({ key: String(index), kind: "p", parts });
  });
  flushList();
  return blocks;
}

const starter = `# Release notes

Ship **form blocks** with labels, not placeholders alone.

## Included

- Password strength
- Faceted filters
- Date range presets
`;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-markdown-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbRow, SbCol, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 56rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Markdown</h1>
        <p class="fg-3 mb-0">Write on the left. Preview updates on the right.</p>
      </header>

      <div sbRow [gutter]="4">
        <div sbCol [span]="12" [md]="6">
          <label for="md-source" class="form-label">Source</label>
          <textarea
            sbTextarea
            id="md-source"
            rows="16"
            class="font-monospace"
            [value]="source()"
            (input)="source.set(valueOf($event))"
          ></textarea>
        </div>
        <div sbCol [span]="12" [md]="6">
          <p class="form-label mb-2">Preview</p>
          <div class="border p-3" style="border-radius: var(--radius); min-height: 20rem">
            @for (block of preview(); track block.key) {
              @if (block.kind === "ul") {
                <ul class="mb-3">
                  @for (item of block.items; track $index) {
                    <li>{{ item }}</li>
                  }
                </ul>
              } @else if (block.kind === "h2") {
                <h2 class="h4 mb-2">{{ block.text }}</h2>
              } @else if (block.kind === "h3") {
                <h3 class="h5 mb-2">{{ block.text }}</h3>
              } @else if (block.kind === "spacer") {
                <div class="mb-2"></div>
              } @else {
                <p class="mb-2">
                  @for (part of block.parts; track $index) {
                    @if (part.bold) {
                      <strong>{{ part.text }}</strong>
                    } @else {
                      <ng-container>{{ part.text }}</ng-container>
                    }
                  }
                </p>
              }
            }
          </div>
        </div>
      </div>
    </main>
  `,
})
export class MarkdownPage {
  protected readonly source = signal(starter);
  protected readonly preview = computed(() => renderMarkdown(this.source()));

  protected valueOf(event: Event) {
    return (event.target as HTMLTextAreaElement).value;
  }
}
