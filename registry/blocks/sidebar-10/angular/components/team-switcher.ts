import { ChangeDetectionStrategy, Component, input, linkedSignal } from "@angular/core";
import { LucideChevronDown, LucideDynamicIcon, LucidePlus, type LucideIcon } from "@lucide/angular";

import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-team-switcher",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideChevronDown, LucideDynamicIcon, LucidePlus, SbDropdownMenuImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    @if (activeTeam(); as active) {
      <ul sbSidebarMenu>
        <li sbSidebarMenuItem>
          <sb-dropdown-menu>
            <button
              sbSidebarMenuButton
              sbDropdownMenuTrigger
              class="w-fit px-2"
              data-bs-placement="bottom-start"
              data-bs-offset="0,4"
              data-bs-strategy="fixed"
            >
              <span
                class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-5"
                style="width: 1.25rem; height: 1.25rem; color: var(--sidebar-primary-foreground); background-color: var(--sidebar-primary)"
              >
                <svg [lucideIcon]="active.logo" [size]="12"></svg>
              </span>
              <span class="text-truncate fw-medium">{{ active.name }}</span>
              <svg lucideChevronDown class="opacity-50"></svg>
            </button>
            <sb-dropdown-menu-content class="rounded-6" style="width: 16rem">
              <sb-dropdown-menu-label class="fs-xs fg-3">Teams</sb-dropdown-menu-label>
              @for (team of teams(); track team.name; let index = $index) {
                <button type="button" sbDropdownMenuItem class="gap-3 p-3" (click)="activeTeam.set(team)">
                  <span
                    class="d-flex align-items-center justify-content-center rounded-1 border"
                    style="width: 1.5rem; height: 1.5rem"
                  >
                    <svg [lucideIcon]="team.logo" [size]="16"></svg>
                  </span>
                  {{ team.name }}
                  <sb-dropdown-menu-shortcut>⌘{{ index + 1 }}</sb-dropdown-menu-shortcut>
                </button>
              }
              <hr sbDropdownMenuSeparator />
              <button type="button" sbDropdownMenuItem class="gap-3 p-3">
                <span
                  class="d-flex align-items-center justify-content-center rounded-5 border bg-body"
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
  readonly teams = input.required<
    {
      name: string;
      logo: LucideIcon;
      plan: string;
    }[]
  >();
  protected readonly activeTeam = linkedSignal(() => this.teams()[0]);
}
