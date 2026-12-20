import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { InlineField } from "@/components/inline-field";

type Row = { id: string; label: string; value: string };

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-inline-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [InlineField],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 28rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Inline edit</h1>
        <p class="fg-3 mb-0">Click a row, edit, then Enter or Escape.</p>
      </header>
      <div>
        @for (row of rows(); track row.id) {
          <app-inline-field [label]="row.label" [value]="row.value" (save)="saveRow(row.id, $event)" />
        }
      </div>
    </main>
  `,
})
export class InlinePage {
  protected readonly rows = signal<Row[]>([
    { id: "title", label: "Job title", value: "Product designer" },
    { id: "location", label: "Location", value: "Mombasa, KE" },
    { id: "timezone", label: "Time zone", value: "Africa/Nairobi" },
  ]);

  protected saveRow(id: string, value: string) {
    this.rows.update((prev) => prev.map((r) => (r.id === id ? { ...r, value } : r)));
  }
}
