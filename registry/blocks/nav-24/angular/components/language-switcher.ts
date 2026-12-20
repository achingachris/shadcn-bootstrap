import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideGlobe } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";

const languages = [
  { id: "en", name: "English", code: "EN" },
  { id: "fr", name: "Français", code: "FR" },
  { id: "es", name: "Español", code: "ES" },
  { id: "de", name: "Deutsch", code: "DE" },
  { id: "sw", name: "Kiswahili", code: "SW" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-language-switcher",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideGlobe, SbButton, SbDropdownMenuImports],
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
            [attr.aria-label]="'Language: ' + language().name"
            data-bs-placement="bottom-end"
            data-bs-offset="0,8"
          >
            <svg lucideGlobe></svg>
            {{ language().code }}
          </button>
          <sb-dropdown-menu-content style="width: 14rem">
            <ng-container sbDropdownMenuRadioGroup [(value)]="current">
              @for (item of languages; track item.id) {
                <button type="button" sbDropdownMenuRadioItem [value]="item.id">
                  <span class="d-flex flex-grow-1 align-items-center gap-2">
                    {{ item.name }}
                    <span class="ms-auto fg-3 fs-xs">{{ item.code }}</span>
                  </span>
                </button>
              }
            </ng-container>
          </sb-dropdown-menu-content>
        </sb-dropdown-menu>
      </header>
      <main class="p-7">
        <h1 class="h3 mb-2">{{ language().name }}</h1>
        <p class="fg-3 mb-0" style="max-width: 36rem">
          The button shows the code. The menu uses each language's own name, and the check follows the choice.
        </p>
      </main>
    </div>
  `,
})
export class LanguageSwitcher {
  protected readonly languages = languages;
  protected readonly current = signal<string | undefined>("en");
  protected readonly language = computed(() => languages.find((item) => item.id === this.current()) ?? languages[0]);
}
