import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideSearch } from "@lucide/angular";

import { SbInput } from "@/components/ui/input";
import { SbInputGroupImports } from "@/components/ui/input-group";

const catalog = [
  { group: "Components", items: ["Button", "Calendar", "Combobox", "Date picker", "Field", "Input"] },
  { group: "Blocks", items: ["Login form", "Dashboard chart", "Sidebar nav", "Settings profile"] },
  { group: "Docs", items: ["Installation", "Theming", "Bootstrap coverage", "Charts guide"] },
];

// The text before, inside and after the first match, or null when nothing matches.
function highlight(text: string, query: string) {
  if (!query) return null;
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index < 0) return null;
  return {
    before: text.slice(0, index),
    match: text.slice(index, index + query.length),
    after: text.slice(index + query.length),
  };
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-autocomplete-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSearch, SbInput, SbInputGroupImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 32rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Autocomplete</h1>
        <p class="fg-3 mb-0">Suggestions group by type and highlight the match.</p>
      </header>

      <div class="position-relative">
        <sb-input-group>
          <sb-input-group-addon>
            <svg lucideSearch [size]="14" aria-hidden="true"></svg>
          </sb-input-group-addon>
          <input
            sbInput
            aria-label="Search catalog"
            aria-autocomplete="list"
            aria-controls="suggest-list"
            placeholder="Search components, blocks, docs"
            [value]="query()"
            (input)="onInput($event)"
          />
        </sb-input-group>

        @if (trimmed()) {
          <div id="suggest-list" role="listbox" class="border mt-2 p-2" style="border-radius: var(--radius)">
            @if (groups().length === 0) {
              <p class="small fg-3 mb-0 px-2 py-2">No matches for "{{ trimmed() }}".</p>
            } @else {
              @for (group of groups(); track group.group) {
                <div class="mb-2">
                  <p class="small fg-3 text-uppercase px-2 mb-1" style="letter-spacing: 0.06em">{{ group.group }}</p>
                  <ul class="list-unstyled mb-0">
                    @for (item of group.items; track item.label) {
                      <li>
                        <button
                          type="button"
                          role="option"
                          [attr.aria-selected]="active() === item.label"
                          class="w-100 text-start border-0 py-2 px-2"
                          [class.bg-1]="active() === item.label"
                          [class.bg-transparent]="active() !== item.label"
                          style="border-radius: var(--radius); cursor: pointer"
                          (click)="choose(item.label)"
                        >@if (item.parts; as parts) {<ng-container>{{ parts.before }}<mark class="bg-subtle-warning px-0">{{ parts.match }}</mark>{{ parts.after }}</ng-container>} @else {<ng-container>{{ item.label }}</ng-container>}</button>
                      </li>
                    }
                  </ul>
                </div>
              }
            }
          </div>
        }
      </div>

      @if (active()) {
        <p class="small mb-0" role="status">
          Selected: <span class="fw-medium">{{ active() }}</span>
        </p>
      }
    </main>
  `,
})
export class AutocompletePage {
  protected readonly query = signal("");
  protected readonly active = signal<string | null>(null);
  protected readonly trimmed = computed(() => this.query().trim());

  protected readonly groups = computed(() => {
    const q = this.trimmed().toLowerCase();
    return catalog
      .map((group) => ({
        ...group,
        items: group.items
          .filter((item) => !q || item.toLowerCase().includes(q))
          .map((item) => ({ label: item, parts: highlight(item, this.trimmed()) })),
      }))
      .filter((group) => group.items.length > 0);
  });

  protected onInput(event: Event) {
    this.query.set((event.target as HTMLInputElement).value);
    this.active.set(null);
  }

  protected choose(item: string) {
    this.active.set(item);
    this.query.set(item);
  }
}
