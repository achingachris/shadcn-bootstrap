import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbFieldImports } from "@/components/ui/field";
import { SbLabel } from "@/components/ui/label";
import { SbRadioGroupImports } from "@/components/ui/radio-group";

const accents = [
  { id: "neutral", label: "Neutral" },
  { id: "blue", label: "Blue" },
  { id: "green", label: "Green" },
  { id: "orange", label: "Orange" },
] as const;

const themes = [
  { value: "light", label: "Light", note: "Always use the light palette" },
  { value: "dark", label: "Dark", note: "Always use the dark palette" },
  { value: "system", label: "System", note: "Follow the OS preference" },
];

const densities = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
  { value: "spacious", label: "Spacious" },
];

// The radios are native, so each group's items share a name and follow the signals through [checked] and (change).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-appearance-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbButton, SbRow, SbCol, SbFieldImports, SbLabel, SbRadioGroupImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 58rem">
      <header class="border-bottom pb-4 mb-5">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Appearance</h1>
        <p class="fg-3 mb-0">Theme, accent color, and density. Preview updates as you choose.</p>
      </header>

      <div sbRow class="g-5">
        <div sbCol [span]="12" [lg]="5" class="d-flex flex-column gap-5">
          <sb-field>
            <label sbFieldLabel class="mb-3">Theme</label>
            <div sbRadioGroup aria-label="Theme" class="d-flex flex-column gap-2">
              @for (option of themes; track option.value) {
                <div class="radio-group-item d-flex align-items-start gap-3 border p-3" style="border-radius: var(--radius)">
                  <input
                    type="radio"
                    sbRadioGroupItem
                    name="theme"
                    [value]="option.value"
                    [id]="'theme-' + option.value"
                    class="mt-1"
                    [checked]="theme() === option.value"
                    (change)="theme.set(option.value)"
                  />
                  <div>
                    <label sbLabel [attr.for]="'theme-' + option.value" class="fw-medium">{{ option.label }}</label>
                    <p class="fg-3 small mb-0">{{ option.note }}</p>
                  </div>
                </div>
              }
            </div>
          </sb-field>

          <sb-field>
            <label sbFieldLabel class="mb-3">Accent</label>
            <div class="d-flex flex-wrap gap-2" role="group" aria-label="Accent color">
              @for (item of accents; track item.id) {
                <button
                  sbButton
                  type="button"
                  size="sm"
                  [variant]="accent() === item.id ? 'default' : 'outline'"
                  [attr.aria-pressed]="accent() === item.id"
                  (click)="accent.set(item.id)"
                >
                  {{ item.label }}
                </button>
              }
            </div>
          </sb-field>

          <sb-field>
            <label sbFieldLabel class="mb-3">Density</label>
            <div sbRadioGroup aria-label="Density" class="d-flex flex-wrap gap-2">
              @for (option of densities; track option.value) {
                <div class="radio-group-item d-flex align-items-center gap-2">
                  <input
                    type="radio"
                    sbRadioGroupItem
                    name="density"
                    [value]="option.value"
                    [id]="'density-' + option.value"
                    [checked]="density() === option.value"
                    (change)="density.set(option.value)"
                  />
                  <label sbLabel [attr.for]="'density-' + option.value">{{ option.label }}</label>
                </div>
              }
            </div>
          </sb-field>
        </div>

        <div sbCol [span]="12" [lg]="7">
          <div
            class="border h-100 d-flex flex-column gap-3"
            style="border-radius: var(--radius)"
            [style.background]="theme() === 'dark' ? 'var(--foreground)' : 'var(--background)'"
            [style.color]="theme() === 'dark' ? 'var(--background)' : 'inherit'"
          >
            <div class="border-bottom" [class]="previewPad()">
              <p class="small mb-1" style="opacity: 0.7">Live preview</p>
              <h2 class="h4 mb-0" style="letter-spacing: -0.03em; color: inherit">Northwind workspace</h2>
            </div>
            <div class="d-flex flex-column gap-3" [class]="previewPad()">
              <div class="d-flex flex-wrap align-items-center gap-2">
                <span sbBadge variant="outline">Accent: {{ accent() }}</span>
                <span sbBadge variant="secondary">{{ theme() }} theme</span>
                <span sbBadge variant="outline">{{ density() }}</span>
              </div>
              <p class="mb-0 small" style="opacity: 0.8">
                Buttons, tables, and sidebars use this density. Accent paints primary actions and focus rings.
              </p>
              <div class="d-flex flex-wrap gap-2">
                <button sbButton type="button" [size]="buttonSize()" [style]="primaryStyle()">Primary action</button>
                <button sbButton type="button" variant="outline" [size]="buttonSize()">Secondary</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  `,
})
export class AppearancePage {
  protected readonly accents = accents;
  protected readonly themes = themes;
  protected readonly densities = densities;

  protected readonly theme = signal("system");
  protected readonly accent = signal("neutral");
  protected readonly density = signal("comfortable");

  protected readonly previewPad = computed(() =>
    this.density() === "compact" ? "p-3" : this.density() === "spacious" ? "p-5" : "p-4",
  );
  protected readonly buttonSize = computed(() => (this.density() === "compact" ? "sm" : "default"));

  protected readonly primaryStyle = computed<Record<string, string> | null>(() =>
    this.theme() === "dark"
      ? {
          "--bs-btn-color": "var(--foreground)",
          "--bs-btn-bg": "var(--background)",
          "--bs-btn-border-color": "var(--background)",
          "--bs-btn-hover-color": "var(--foreground)",
          "--bs-btn-hover-bg": "var(--background)",
          "--bs-btn-hover-border-color": "var(--background)",
        }
      : null,
  );
}
