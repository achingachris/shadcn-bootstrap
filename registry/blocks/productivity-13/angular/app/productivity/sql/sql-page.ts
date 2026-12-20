import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucidePlay, LucideRotateCcw } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbTableImports } from "@/components/ui/table";
import { SbTextarea } from "@/components/ui/textarea";

interface HistoryItem {
  id: string;
  sql: string;
  ms: number;
}

const historySeed: HistoryItem[] = [
  { id: "h1", sql: "SELECT id, name, health FROM projects ORDER BY updated_at DESC LIMIT 20;", ms: 42 },
  { id: "h2", sql: "SELECT date_trunc('day', created_at), count(*) FROM deployments GROUP BY 1;", ms: 118 },
  { id: "h3", sql: "EXPLAIN ANALYZE SELECT * FROM tasks WHERE status = 'open';", ms: 67 },
];

const resultRows = [
  { id: "p1", name: "Blocks catalog", health: "On track" },
  { id: "p2", name: "Theme generator", health: "At risk" },
  { id: "p3", name: "Docs coverage", health: "On track" },
  { id: "p4", name: "CLI scaffolding", health: "Blocked" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-sql-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlay, LucideRotateCcw, SbBadge, SbButton, SbRow, SbCol, SbTableImports, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 78rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Database · production replica</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">SQL console</h1>
        </div>
        <div class="d-flex gap-2">
          <button sbButton type="button" size="sm" variant="outline" (click)="sql.set('')">
            <svg lucideRotateCcw [size]="14" aria-hidden="true"></svg>
            Clear
          </button>
          <button sbButton type="button" size="sm" [disabled]="running() || !sql().trim()" (click)="run()">
            <svg lucidePlay [size]="14" aria-hidden="true"></svg>
            {{ running() ? "Running..." : "Run" }}
          </button>
        </div>
      </header>

      <div sbRow class="g-4">
        <div sbCol [lg]="3">
          <section class="border h-100" style="border-radius: var(--radius)">
            <div class="px-3 py-3 border-bottom">
              <h2 class="h6 mb-0">History</h2>
            </div>
            <ul class="list-unstyled mb-0">
              @for (item of history(); track item.id) {
                <li [class.border-top]="$index > 0">
                  <button
                    type="button"
                    class="w-100 text-start border-0 bg-transparent p-3"
                    style="cursor: pointer"
                    (click)="pick(item)"
                  >
                    <p class="small mb-1 font-monospace text-truncate">{{ item.sql }}</p>
                    <span class="fg-3" style="font-size: 0.75rem">{{ item.ms }} ms</span>
                  </button>
                </li>
              }
            </ul>
          </section>
        </div>

        <div sbCol [lg]="9" class="d-flex flex-column gap-3">
          <label class="visually-hidden" for="sql-editor">SQL query</label>
          <textarea
            sbTextarea
            id="sql-editor"
            rows="8"
            class="font-monospace"
            style="font-size: 0.875rem"
            [value]="sql()"
            (input)="onSql($event)"
          ></textarea>

          <div class="border overflow-x-auto" style="border-radius: var(--radius)">
            <div class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between">
              <h2 class="h6 mb-0">Results</h2>
              @if (hasResults()) {
                <span sbBadge variant="outline">{{ resultRows.length }} rows · {{ lastMs() }} ms</span>
              }
            </div>
            @if (!hasResults()) {
              <p class="fg-3 small mb-0 p-4">Run a query to see results.</p>
            } @else {
              <sb-table>
                <thead sbTableHeader>
                  <tr sbTableRow>
                    <th sbTableHead>id</th>
                    <th sbTableHead>name</th>
                    <th sbTableHead>health</th>
                  </tr>
                </thead>
                <tbody sbTableBody>
                  @for (row of resultRows; track row.id) {
                    <tr sbTableRow>
                      <td sbTableCell class="font-monospace small">{{ row.id }}</td>
                      <td sbTableCell>{{ row.name }}</td>
                      <td sbTableCell>{{ row.health }}</td>
                    </tr>
                  }
                </tbody>
              </sb-table>
            }
          </div>
        </div>
      </div>
    </main>
  `,
})
export class SqlPage {
  protected readonly resultRows = resultRows;
  protected readonly sql = signal(historySeed[0].sql);
  protected readonly history = signal<HistoryItem[]>(historySeed);
  protected readonly running = signal(false);
  protected readonly hasResults = signal(true);
  protected readonly lastMs = signal(42);

  protected onSql(event: Event) {
    this.sql.set((event.target as HTMLTextAreaElement).value);
  }

  protected pick(item: HistoryItem) {
    this.sql.set(item.sql);
    this.hasResults.set(false);
  }

  protected run() {
    const clean = this.sql().trim();
    if (!clean) return;
    this.running.set(true);
    window.setTimeout(() => {
      const ms = 30 + Math.floor(Math.random() * 90);
      this.lastMs.set(ms);
      this.hasResults.set(true);
      this.history.update((prev) => [{ id: `h${Date.now()}`, sql: clean, ms }, ...prev].slice(0, 8));
      this.running.set(false);
    }, 350);
  }
}
