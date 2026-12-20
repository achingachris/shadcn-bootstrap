import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-sidebar-opt-in-form",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCardImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-card size="sm" class="shadow-none">
      <sb-card-header>
        <sb-card-title class="fs-sm">Subscribe to our newsletter</sb-card-title>
        <sb-card-description>Opt-in to receive updates and news about the sidebar.</sb-card-description>
      </sb-card-header>
      <sb-card-content class="pt-3">
        <form>
          <div class="d-grid" style="gap: 0.625rem">
            <input sbSidebarInput type="email" placeholder="Email" />
            <!-- The sidebar's primary colors through the button's theme tokens, so hover still darkens them. -->
            <button
              sbButton
              class="w-100 shadow-none"
              size="sm"
              style="--bs-theme-bg: var(--sidebar-primary); --bs-theme-contrast: var(--sidebar-primary-foreground)"
            >
              Subscribe
            </button>
          </div>
        </form>
      </sb-card-content>
    </sb-card>
  `,
})
export class SidebarOptInForm {}
