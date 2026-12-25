import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideArrowRight, LucideCheck, LucideGlobe } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbInputGroupImports } from "@/components/ui/input-group";
import { SbNativeSelectImports } from "@/components/ui/native-select";
import { SbRadioGroupImports } from "@/components/ui/radio-group";

const teamSizes = [
  { value: "1-5", label: "Just a few (1 to 5)" },
  { value: "6-25", label: "Growing team (6 to 25)" },
  { value: "26-100", label: "Multiple squads (26 to 100)" },
  { value: "100+", label: "Organization (100+)" },
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// The radios are native, so they share a name and follow the size signal through [checked] and (change).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-workspace-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideArrowRight,
    LucideCheck,
    LucideGlobe,
    SbBadge,
    SbButton,
    SbFieldImports,
    SbRow,
    SbCol,
    SbInput,
    SbInputGroupImports,
    SbNativeSelectImports,
    SbRadioGroupImports,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <div class="w-100" style="max-width: 60rem">
        <header class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
          <span class="fw-semibold">Acme</span>
          <span class="fg-3 small">Create workspace</span>
        </header>

        <div sbRow [gutter]="6" class="align-items-start">
          <div sbCol [span]="12" [lg]="6">
            @if (created()) {
              <section role="status" class="d-flex flex-column gap-4">
                <svg lucideCheck [size]="24" aria-hidden="true"></svg>
                <div>
                  <h1 class="h2 mb-2" style="letter-spacing: -0.04em">{{ name() || "Workspace" }} is ready</h1>
                  <p class="fg-3 mb-0">
                    Your workspace is provisioned at
                    <span class="font-monospace">acme.app/{{ activeSlug() }}</span>.
                  </p>
                </div>
                <div class="d-flex flex-wrap gap-2">
                  <a sbButton href="#">Open workspace</a>
                  <button sbButton type="button" variant="outline" (click)="created.set(false)">Edit details</button>
                </div>
              </section>
            } @else {
              <form class="d-flex flex-column gap-4" (submit)="onSubmit($event)">
                <div>
                  <h1 class="h2 mb-2" style="letter-spacing: -0.04em">Create your workspace</h1>
                  <p class="fg-3 mb-0">Workspaces hold projects, members, and billing. You can add more later.</p>
                </div>

                <sb-field-group>
                  <sb-field>
                    <label sbFieldLabel for="ws-name">Workspace name</label>
                    <input sbInput id="ws-name" required [value]="name()" (input)="onName($event)" />
                  </sb-field>

                  <sb-field>
                    <label sbFieldLabel for="ws-slug">Workspace URL</label>
                    <sb-input-group>
                      <sb-input-group-addon>acme.app/</sb-input-group-addon>
                      <input sbInput id="ws-slug" required [value]="slug()" (input)="onSlug($event)" />
                    </sb-input-group>
                    <sb-field-description>Lowercase letters, numbers, and hyphens only.</sb-field-description>
                  </sb-field>

                  <sb-field>
                    <label sbFieldLabel for="ws-region">Data residency region</label>
                    <select #regionField sbNativeSelect id="ws-region" [value]="region()" (change)="region.set(regionField.value)">
                      <option sbNativeSelectOption value="eu-west">Europe (Frankfurt)</option>
                      <option sbNativeSelectOption value="af-east">Africa (Nairobi)</option>
                      <option sbNativeSelectOption value="us-east">United States (Virginia)</option>
                    </select>
                  </sb-field>

                  <fieldset sbFieldSet>
                    <legend sbFieldLegend variant="label" id="ws-size-label">Team size</legend>
                    <div sbRadioGroup aria-labelledby="ws-size-label" class="d-grid grid-cols-1 sm:grid-cols-2 gap-2">
                      @for (item of teamSizes; track item.value) {
                        <label
                          [attr.for]="'size-' + item.value"
                          class="d-flex align-items-center gap-2 border p-3 mb-0 small"
                          style="border-radius: var(--radius); cursor: pointer"
                          [style.border-color]="size() === item.value ? 'var(--foreground)' : null"
                        >
                          <input
                            type="radio"
                            sbRadioGroupItem
                            name="ws-size"
                            [value]="item.value"
                            [id]="'size-' + item.value"
                            [checked]="size() === item.value"
                            (change)="size.set(item.value)"
                          />
                          <span>{{ item.label }}</span>
                        </label>
                      }
                    </div>
                  </fieldset>
                </sb-field-group>

                <button sbButton type="submit" class="align-self-start">
                  Create workspace
                  <svg lucideArrowRight [size]="15" aria-hidden="true"></svg>
                </button>
              </form>
            }
          </div>

          <div sbCol [span]="12" [lg]="6">
            <aside
              class="bg-1 border p-5 md:p-6 d-flex flex-column gap-4"
              style="border-radius: calc(var(--radius) + 6px)"
              aria-label="Workspace preview"
            >
              <div class="d-flex align-items-center justify-content-between gap-2 border-bottom pb-3">
                <span class="fg-3 small font-monospace text-truncate">https://acme.app/{{ activeSlug() }}</span>
                <span sbBadge variant="outline">{{ region() }}</span>
              </div>

              <div class="bg-body border p-4 d-flex flex-column gap-4" style="border-radius: var(--radius)">
                <div class="d-flex align-items-center gap-3">
                  <span
                    class="d-inline-flex align-items-center justify-content-center fw-semibold flex-shrink-0"
                    style="width: 2.75rem; height: 2.75rem; border-radius: var(--radius); background: var(--foreground); color: var(--background)"
                  >
                    {{ monogram() }}
                  </span>
                  <div class="min-w-0">
                    <p class="mb-0 fw-semibold text-truncate">{{ name() || "Untitled workspace" }}</p>
                    <p class="fg-3 small mb-0">{{ size() }} seats · Free trial</p>
                  </div>
                </div>

                <dl class="d-flex flex-column gap-2 border-top pt-3 mb-0 small">
                  <div class="d-flex justify-content-between gap-2">
                    <dt class="fg-3 fw-normal">Default role</dt>
                    <dd class="mb-0">Editor</dd>
                  </div>
                  <div class="d-flex justify-content-between gap-2">
                    <dt class="fg-3 fw-normal">Residency</dt>
                    <dd class="mb-0 d-inline-flex align-items-center gap-1">
                      <svg lucideGlobe [size]="13" aria-hidden="true"></svg>
                      {{ region() }}
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </main>
  `,
})
export class WorkspacePage {
  protected readonly teamSizes = teamSizes;
  protected readonly name = signal("Northwind");
  protected readonly slug = signal("northwind");
  protected readonly slugEdited = signal(false);
  protected readonly size = signal("6-25");
  protected readonly region = signal("eu-west");
  protected readonly created = signal(false);

  protected readonly monogram = computed(() => (this.name().trim()[0] ?? "N").toUpperCase());
  protected readonly activeSlug = computed(() => this.slug() || "workspace");

  protected onName(event: Event) {
    const next = (event.target as HTMLInputElement).value;
    this.name.set(next);
    if (!this.slugEdited()) this.slug.set(slugify(next));
  }

  protected onSlug(event: Event) {
    const input = event.target as HTMLInputElement;
    this.slugEdited.set(true);
    this.slug.set(slugify(input.value));
    // Show the cleaned slug even when it matches the last one (a typed space), as React's controlled input does.
    if (input.value !== this.slug()) input.value = this.slug();
  }

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.created.set(true);
  }
}
