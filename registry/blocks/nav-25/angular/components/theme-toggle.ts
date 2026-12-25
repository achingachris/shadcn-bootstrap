import { ChangeDetectionStrategy, Component, afterNextRender, computed, signal } from "@angular/core";
import { LucideDynamicIcon, LucideMonitor, LucideMoon, LucideSun } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";

const modes = [
  { id: "light", label: "Light", icon: LucideSun },
  { id: "dark", label: "Dark", icon: LucideMoon },
  { id: "system", label: "System", icon: LucideMonitor },
] as const;

type Mode = (typeof modes)[number]["id"];

// Each mode's icon comes from its data, so it renders through Lucide's dynamic icon (svg[lucideIcon]).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-theme-toggle",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, SbButton, SbDropdownMenuImports],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column">
      <header class="d-flex align-items-center gap-3 border-bottom px-4" style="height: 3.5rem">
        <span class="fw-medium">Acme</span>
        <sb-dropdown-menu class="ms-auto">
          <button
            type="button"
            sbButton
            sbDropdownMenuTrigger
            variant="outline"
            size="sm"
            class="gap-2"
            [attr.aria-label]="'Theme: ' + current().label"
            data-bs-placement="bottom-end"
            data-bs-offset="0,8"
          >
            <svg [lucideIcon]="current().icon"></svg>
            {{ current().label }}
          </button>
          <sb-dropdown-menu-content style="width: 12rem">
            <ng-container sbDropdownMenuRadioGroup [value]="mode()" (valueChange)="choose($event)">
              @for (item of modes; track item.id) {
                <button type="button" sbDropdownMenuRadioItem [value]="item.id">
                  <svg [lucideIcon]="item.icon"></svg>
                  {{ item.label }}
                </button>
              }
            </ng-container>
          </sb-dropdown-menu-content>
        </sb-dropdown-menu>
      </header>
      <main class="d-flex flex-column gap-3 p-7">
        <h1 class="h3 mb-0">Theme</h1>
        <p class="fg-3 mb-0" style="max-width: 36rem">
          Light and dark set the page. System follows the device. The sample card uses the same tokens as the rest of the UI.
        </p>
        <div class="rounded-6 border p-4" style="max-width: 24rem">
          <h2 class="h6">Sample card</h2>
          <p class="fg-3 mb-0">Borders, text, and the surface all follow the choice.</p>
        </div>
      </main>
    </div>
  `,
})
export class ThemeToggle {
  protected readonly modes = modes;
  protected readonly mode = signal<Mode>("system");
  protected readonly current = computed(() => modes.find((item) => item.id === this.mode()) ?? modes[2]);

  constructor() {
    // In the browser, after the first render: start from the theme the page already has.
    afterNextRender(() => {
      const current = document.documentElement.getAttribute("data-bs-theme");
      if (current === "light" || current === "dark") this.mode.set(current);
    });
  }

  protected choose(next: string | undefined) {
    const value = (next ?? "system") as Mode;
    this.mode.set(value);
    const root = document.documentElement;
    if (value === "system") root.removeAttribute("data-bs-theme");
    else root.setAttribute("data-bs-theme", value);
  }
}
