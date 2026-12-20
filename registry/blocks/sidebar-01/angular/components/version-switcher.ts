import { ChangeDetectionStrategy, Component, input, linkedSignal } from "@angular/core";
import { LucideCheck, LucideChevronsUpDown, LucideGalleryVerticalEnd } from "@lucide/angular";
import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-version-switcher",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideChevronsUpDown, LucideGalleryVerticalEnd, SbDropdownMenuImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <ul sbSidebarMenu>
      <li sbSidebarMenuItem>
        <sb-dropdown-menu>
          <!-- "fixed" lets the menu leave the sidebar's scroll area. -->
          <button
            sbSidebarMenuButton
            size="lg"
            sbDropdownMenuTrigger
            data-bs-placement="bottom-start"
            data-bs-strategy="fixed"
          >
            <span
              class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6"
              style="width: 2rem; height: 2rem; color: var(--sidebar-primary-foreground); background-color: var(--sidebar-primary)"
            >
              <svg lucideGalleryVerticalEnd [size]="16"></svg>
            </span>
            <span class="d-flex flex-column lh-1" style="gap: 0.125rem">
              <span class="fw-medium">Documentation</span>
              <span>v{{ selectedVersion() }}</span>
            </span>
            <svg lucideChevronsUpDown class="ms-auto"></svg>
          </button>
          <sb-dropdown-menu-content style="min-width: 14rem">
            @for (version of versions(); track version) {
              <button type="button" sbDropdownMenuItem (click)="selectedVersion.set(version)">
                v{{ version }}
                @if (version === selectedVersion()) {
                  <svg lucideCheck class="ms-auto"></svg>
                }
              </button>
            }
          </sb-dropdown-menu-content>
        </sb-dropdown-menu>
      </li>
    </ul>
  `,
})
export class VersionSwitcher {
  readonly versions = input.required<string[]>();
  readonly defaultVersion = input.required<string>();
  protected readonly selectedVersion = linkedSignal(() => this.defaultVersion());
}
