import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideArrowUpRight, LucideSearch } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbInput } from "@/components/ui/input";
import { SbInputGroupImports } from "@/components/ui/input-group";
import { SbNativeSelectImports } from "@/components/ui/native-select";

const integrations = [
  { name: "GitHub Actions", category: "CI/CD", status: "Connected", events: 14200, note: "Triggers preview builds and status checks on every PR." },
  { name: "Linear", category: "Issues", status: "Connected", events: 3840, note: "Bi-directional sync for release issues and customer tickets." },
  { name: "Stripe Billing", category: "Payments", status: "Connected", events: 9120, note: "Streams subscription invoices and seat overage webhooks." },
  { name: "Datadog", category: "Observability", status: "Available", events: 0, note: "Forwards edge latency traces and 5xx spike alerts." },
];

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-card-list-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowUpRight, LucideSearch, SbBadge, SbInput, SbInputGroupImports, SbNativeSelectImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 60rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Integrations</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Card list</h1>
        </div>
        <div class="d-flex flex-wrap gap-2">
          <sb-input-group style="width: 15rem">
            <sb-input-group-addon>
              <svg lucideSearch [size]="14" aria-hidden="true"></svg>
            </sb-input-group-addon>
            <input
              #search
              sbInput
              [value]="query()"
              (input)="query.set(search.value)"
              placeholder="Search..."
              aria-label="Search integrations"
            />
          </sb-input-group>
          <select
            #sortSelect
            sbNativeSelect
            [value]="sort()"
            (change)="sort.set(sortSelect.value === 'name' ? 'name' : 'events')"
            aria-label="Sort integrations"
            style="width: 10rem"
          >
            <option sbNativeSelectOption value="events">Most active</option>
            <option sbNativeSelectOption value="name">Alphabetical</option>
          </select>
        </div>
      </header>

      <div class="d-flex flex-column gap-3">
        @for (item of visible(); track item.name) {
          <article
            class="border p-4 d-flex flex-wrap align-items-center justify-content-between gap-3"
            style="border-radius: var(--radius)"
          >
            <div style="max-width: 36rem">
              <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
                <h2 class="h6 mb-0">{{ item.name }}</h2>
                <span sbBadge variant="outline">{{ item.category }}</span>
                <span sbBadge [variant]="item.status === 'Connected' ? 'secondary' : 'default'">{{ item.status }}</span>
              </div>
              <p class="fg-3 small mb-0">{{ item.note }}</p>
            </div>
            <div class="d-flex align-items-center gap-4">
              <div class="text-end">
                <span class="font-monospace small fw-medium d-block">{{ item.events.toLocaleString() }}</span>
                <span class="fg-3" style="font-size: 0.75rem">events / 30d</span>
              </div>
              <a href="#" class="btn btn-sm btn-outline d-inline-flex align-items-center gap-1">
                Configure
                <svg lucideArrowUpRight [size]="13" aria-hidden="true"></svg>
              </a>
            </div>
          </article>
        }
      </div>
    </main>
  `,
})
export class CardListPage {
  protected readonly query = signal("");
  protected readonly sort = signal<"name" | "events">("events");
  protected readonly visible = computed(() => {
    const q = this.query().toLowerCase();
    const sort = this.sort();
    return integrations
      .filter((i) => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q))
      .sort((a, b) => (sort === "events" ? b.events - a.events : a.name.localeCompare(b.name)));
  });
}
