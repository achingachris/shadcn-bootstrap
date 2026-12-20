import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideKeyboard, LucideSearch } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbInput } from "@/components/ui/input";
import { SbKbdImports } from "@/components/ui/kbd";
import { SbSeparator } from "@/components/ui/separator";

const shortcuts = [
  { id: "s1", action: "Open command palette", keys: ["⌘", "K"], group: "General" },
  { id: "s2", action: "Save draft", keys: ["⌘", "S"], group: "General" },
  { id: "s3", action: "Search workspace", keys: ["/", ""], group: "General" },
  { id: "s4", action: "New document", keys: ["⌘", "N"], group: "Editing" },
  { id: "s5", action: "Bold selection", keys: ["⌘", "B"], group: "Editing" },
  { id: "s6", action: "Toggle sidebar", keys: ["⌘", "\\"], group: "Navigation" },
  { id: "s7", action: "Go to inbox", keys: ["G", "I"], group: "Navigation" },
  { id: "s8", action: "Go to settings", keys: ["G", ","], group: "Navigation" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-shortcuts-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideKeyboard, LucideSearch, SbButton, SbDialogImports, SbInput, SbKbdImports, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 40rem">
      <header class="mb-5">
        <p class="fg-3 small mb-1">Productivity</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Keyboard shortcuts</h1>
        <p class="fg-3 mb-0">Search the catalog from a dialog you can open anywhere.</p>
      </header>

      <sb-dialog>
        <button sbButton sbDialogTrigger type="button">
          <svg lucideKeyboard [size]="16" aria-hidden="true"></svg>
          View shortcuts
        </button>
        <dialog sbDialogContent class="p-0 overflow-hidden" style="width: min(100%, 32rem)">
          <sb-dialog-header class="px-4 pt-4 pb-0">
            <h2 sbDialogTitle>Keyboard shortcuts</h2>
            <p sbDialogDescription>Filter by action, group, or key.</p>
          </sb-dialog-header>
          <div class="px-4 py-3">
            <label class="visually-hidden" for="shortcut-search">Search shortcuts</label>
            <div class="position-relative">
              <svg
                lucideSearch
                [size]="16"
                aria-hidden="true"
                class="position-absolute top-50 translate-middle-y ms-3 fg-3"
              ></svg>
              <input
                sbInput
                id="shortcut-search"
                [value]="query()"
                (input)="query.set(valueOf($event))"
                placeholder="Search shortcuts"
                class="ps-9"
                style="padding-inline-start: 2.25rem"
              />
            </div>
          </div>
          <sb-separator />
          <div class="px-4 py-3 overflow-auto" style="max-height: 20rem">
            @if (groups().length === 0) {
              <p class="fg-3 small mb-0">No shortcuts match "{{ query() }}".</p>
            } @else {
              @for (group of groups(); track group) {
                <div class="mb-4">
                  <p class="fg-3 small text-uppercase mb-2" style="letter-spacing: 0.06em">{{ group }}</p>
                  <ul class="list-unstyled mb-0">
                    @for (item of itemsIn(group); track item.id) {
                      <li class="d-flex align-items-center justify-content-between gap-3 py-2 border-bottom">
                        <span class="small">{{ item.action }}</span>
                        <kbd sbKbdGroup>
                          @for (key of keysOf(item); track key) {
                            <kbd sbKbd>{{ key }}</kbd>
                          }
                        </kbd>
                      </li>
                    }
                  </ul>
                </div>
              }
            }
          </div>
        </dialog>
      </sb-dialog>
    </main>
  `,
})
export class ShortcutsPage {
  protected readonly query = signal("");

  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return shortcuts;
    return shortcuts.filter(
      (item) =>
        item.action.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keys.join("").toLowerCase().includes(q),
    );
  });

  protected readonly groups = computed(() => [...new Set(this.filtered().map((item) => item.group))]);

  protected itemsIn(group: string) {
    return this.filtered().filter((item) => item.group === group);
  }

  protected keysOf(item: (typeof shortcuts)[number]) {
    return item.keys.filter(Boolean);
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
