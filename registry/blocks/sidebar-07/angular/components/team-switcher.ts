import { ChangeDetectionStrategy, Component, computed, input, signal } from "@angular/core";
import { LucideChevronsUpDown, LucideDynamicIcon, LucidePlus, type LucideIcon } from "@lucide/angular";

import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";
import { SbSidebarImports } from "@/components/ui/sidebar";

type Team = { name: string; logo: LucideIcon; plan: string };

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-team-switcher",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideChevronsUpDown, LucideDynamicIcon, LucidePlus, SbDropdownMenuImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    @if (activeTeam(); as active) {
      <ul sbSidebarMenu>
        <li sbSidebarMenuItem>
          <sb-dropdown-menu>
            <!-- Below the button on phones, beside the sidebar from md up. -->
            <button
              sbSidebarMenuButton
              size="lg"
              sbDropdownMenuTrigger
              data-bs-placement="bottom-start md:end-start"
              data-bs-offset="0,4"
              data-bs-strategy="fixed"
            >
              <span
                class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6"
                style="width: 2rem; height: 2rem; color: var(--sidebar-primary-foreground); background-color: var(--sidebar-primary)"
              >
                <svg [lucideIcon]="active.logo" [size]="16"></svg>
              </span>
              <span class="d-grid flex-grow-1 text-start fs-sm lh-sm" style="min-width: 0">
                <span class="text-truncate fw-medium">{{ active.name }}</span>
                <span class="text-truncate fs-xs">{{ active.plan }}</span>
              </span>
              <svg lucideChevronsUpDown class="ms-auto"></svg>
            </button>
            <sb-dropdown-menu-content class="rounded-6" style="min-width: 14rem">
              <sb-dropdown-menu-label class="fs-xs fg-3">Teams</sb-dropdown-menu-label>
              @for (team of teams(); track team.name; let index = $index) {
                <button type="button" sbDropdownMenuItem class="gap-3 p-3" (click)="selected.set(team)">
                  <span
                    class="d-flex align-items-center justify-content-center rounded-5 border"
                    style="width: 1.5rem; height: 1.5rem"
                  >
                    <svg [lucideIcon]="team.logo" [size]="14"></svg>
                  </span>
                  {{ team.name }}
                  <sb-dropdown-menu-shortcut>⌘{{ index + 1 }}</sb-dropdown-menu-shortcut>
                </button>
              }
              <hr sbDropdownMenuSeparator />
              <button type="button" sbDropdownMenuItem class="gap-3 p-3">
                <span
                  class="d-flex align-items-center justify-content-center rounded-5 border"
                  style="width: 1.5rem; height: 1.5rem"
                >
                  <svg lucidePlus></svg>
                </span>
                <span class="fw-medium fg-3">Add team</span>
              </button>
            </sb-dropdown-menu-content>
          </sb-dropdown-menu>
        </li>
      </ul>
    }
  `,
})
export class TeamSwitcher {
  readonly teams = input.required<Team[]>();
  /** The team picked from the menu; until then, the first one (React's useState(teams[0])). */
  protected readonly selected = signal<Team | undefined>(undefined);
  protected readonly activeTeam = computed(() => this.selected() ?? this.teams()[0]);
}
