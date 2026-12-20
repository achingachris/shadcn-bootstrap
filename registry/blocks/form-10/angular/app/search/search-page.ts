import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideClock, LucideSearch, LucideX } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";
import { SbInputGroupImports } from "@/components/ui/input-group";
import { SbSelectImports } from "@/components/ui/select";

const initialRecent = ["invoice template", "sidebar nav", "password strength", "date range"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-search-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideClock, LucideSearch, LucideX, SbButton, SbInput, SbInputGroupImports, SbSelectImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Search</h1>
        <p class="fg-3 mb-0">Scope the query, then pick a recent search.</p>
      </header>

      <form class="d-flex flex-column gap-3" (submit)="onSubmit($event)">
        <div class="d-flex flex-wrap gap-2">
          <sb-select [value]="scope()" (valueChange)="setScope($event)">
            <button sbSelectTrigger aria-label="Search scope" class="w-auto">
              <span sbSelectValue></span>
            </button>
            <div sbSelectContent>
              <button sbSelectItem value="all">All</button>
              <button sbSelectItem value="docs">Docs</button>
              <button sbSelectItem value="blocks">Blocks</button>
              <button sbSelectItem value="components">Components</button>
            </div>
          </sb-select>
          <sb-input-group class="flex-grow-1">
            <sb-input-group-addon>
              <svg lucideSearch [size]="14" aria-hidden="true"></svg>
            </sb-input-group-addon>
            <input
              #queryField
              sbInput
              aria-label="Search query"
              placeholder="Search the library"
              [value]="query()"
              (input)="query.set(queryField.value)"
            />
          </sb-input-group>
          <button sbButton type="submit">Search</button>
        </div>
      </form>

      @if (last()) {
        <p class="small mb-0" role="status">
          Last search: <span class="fw-medium">{{ last() }}</span>
        </p>
      }

      <section>
        <div class="d-flex align-items-center justify-content-between mb-2">
          <h2 class="h6 mb-0">Recent</h2>
          <button sbButton type="button" size="sm" variant="ghost" [disabled]="!recent().length" (click)="recent.set([])">Clear</button>
        </div>
        @if (recent().length === 0) {
          <p class="fg-3 small mb-0">No recent searches.</p>
        } @else {
          <ul class="list-unstyled mb-0 d-flex flex-column">
            @for (item of recent(); track item) {
              <li class="d-flex align-items-center gap-2 border-bottom py-2">
                <svg lucideClock [size]="14" class="fg-3" aria-hidden="true"></svg>
                <button
                  type="button"
                  class="btn btn-link p-0 text-decoration-none flex-grow-1 text-start"
                  (click)="runSearch(item)"
                >
                  {{ item }}
                </button>
                <button
                  sbButton
                  type="button"
                  size="sm"
                  variant="ghost"
                  [attr.aria-label]="'Remove ' + item"
                  (click)="remove(item)"
                >
                  <svg lucideX [size]="14" aria-hidden="true"></svg>
                </button>
              </li>
            }
          </ul>
        }
      </section>
    </main>
  `,
})
export class SearchPage {
  protected readonly scope = signal("all");
  protected readonly query = signal("");
  protected readonly recent = signal(initialRecent);
  protected readonly last = signal<string | null>(null);

  protected setScope(value: string | undefined) {
    if (value !== undefined) this.scope.set(value);
  }

  protected runSearch(value: string) {
    const trimmed = value.trim();
    if (!trimmed) return;
    this.last.set(`${this.scope()}: ${trimmed}`);
    this.recent.update((prev) => [trimmed, ...prev.filter((item) => item !== trimmed)].slice(0, 6));
    this.query.set("");
  }

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.runSearch(this.query());
  }

  protected remove(item: string) {
    this.recent.update((prev) => prev.filter((r) => r !== item));
  }
}
