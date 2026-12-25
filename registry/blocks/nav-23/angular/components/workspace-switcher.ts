import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideChevronsUpDown, LucidePlus } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";

const workspaces = [
  { id: "acme", name: "Acme", plan: "Pro" },
  { id: "northwind", name: "Northwind", plan: "Free" },
  { id: "globex", name: "Globex", plan: "Enterprise" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-workspace-switcher",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideChevronsUpDown, LucidePlus, SbButton, SbDropdownMenuImports],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column">
      <header class="d-flex align-items-center gap-3 border-bottom px-4" style="height: 3.5rem">
        <sb-dropdown-menu>
          <button
            type="button"
            sbButton
            sbDropdownMenuTrigger
            variant="ghost"
            class="gap-2 px-2"
            data-bs-placement="bottom-start"
            data-bs-offset="0,8"
          >
            <span
              class="d-flex align-items-center justify-content-center rounded-4 fw-medium"
              style="width: 1.5rem; height: 1.5rem; background: var(--muted)"
            >{{ workspace().name.slice(0, 1) }}</span>
            {{ workspace().name }}
            <svg lucideChevronsUpDown></svg>
          </button>
          <sb-dropdown-menu-content style="width: 16rem">
            <sb-dropdown-menu-label>Workspaces</sb-dropdown-menu-label>
            <hr sbDropdownMenuSeparator />
            <ng-container sbDropdownMenuRadioGroup [(value)]="current">
              @for (item of workspaces; track item.id) {
                <button type="button" sbDropdownMenuRadioItem [value]="item.id">
                  <span class="d-flex flex-column align-items-start">
                    <span>{{ item.name }}</span>
                    <span class="fg-3 fs-xs">{{ item.plan }}</span>
                  </span>
                </button>
              }
            </ng-container>
            <hr sbDropdownMenuSeparator />
            <button type="button" sbDropdownMenuItem>
              <svg lucidePlus></svg>
              Create workspace
            </button>
          </sb-dropdown-menu-content>
        </sb-dropdown-menu>
      </header>
      <main class="p-7">
        <h1 class="h3 mb-2">{{ workspace().name }}</h1>
        <p class="fg-3 mb-0" style="max-width: 36rem">
          The check marks the workspace you are in. Creating one is a separate action under the list.
        </p>
      </main>
    </div>
  `,
})
export class WorkspaceSwitcher {
  protected readonly workspaces = workspaces;
  protected readonly current = signal<string | undefined>(workspaces[0].id);
  protected readonly workspace = computed(() => workspaces.find((item) => item.id === this.current()) ?? workspaces[0]);
}
