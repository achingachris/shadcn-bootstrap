import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideCheckSquare, LucideGripVertical, LucideList, LucidePlus, LucideType } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbSelectImports } from "@/components/ui/select";
import { SbSwitch } from "@/components/ui/switch";

type FieldType = "text" | "select" | "checkbox";

type BuilderField = {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
};

// The icon for each entry is picked by its type in the template.
const palette: { type: FieldType; label: string }[] = [
  { type: "text", label: "Short text" },
  { type: "select", label: "Dropdown" },
  { type: "checkbox", label: "Checkbox" },
];

let nextId = 3;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-builder-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideCheckSquare,
    LucideGripVertical,
    LucideList,
    LucidePlus,
    LucideType,
    SbBadge,
    SbButton,
    SbFieldImports,
    SbRow,
    SbCol,
    SbInput,
    SbSelectImports,
    SbSwitch,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 64rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Form builder</h1>
          <p class="fg-3 mb-0">Drag fields from the palette, then tune settings.</p>
        </div>
        <span sbBadge variant="outline">{{ fields().length }} fields</span>
      </header>

      <div sbRow [gutter]="4">
        <div sbCol [span]="12" [lg]="3">
          <aside class="d-flex flex-column gap-2">
            <p class="small fg-3 text-uppercase mb-1" style="letter-spacing: 0.06em">Palette</p>
            @for (item of palette; track item.type) {
              <button sbButton type="button" variant="outline" class="justify-content-start" (click)="addField(item.type)">
                @switch (item.type) {
                  @case ("text") {
                    <svg lucideType [size]="14" aria-hidden="true"></svg>
                  }
                  @case ("select") {
                    <svg lucideList [size]="14" aria-hidden="true"></svg>
                  }
                  @case ("checkbox") {
                    <svg lucideCheckSquare [size]="14" aria-hidden="true"></svg>
                  }
                }
                {{ item.label }}
                <svg lucidePlus [size]="14" class="ms-auto" aria-hidden="true"></svg>
              </button>
            }
          </aside>
        </div>

        <div sbCol [span]="12" [lg]="5">
          <section class="border p-3 d-flex flex-column gap-2" style="border-radius: var(--radius); min-height: 20rem">
            <p class="small fg-3 text-uppercase mb-1" style="letter-spacing: 0.06em">Canvas</p>
            @for (field of fields(); track field.id) {
              <button
                type="button"
                class="d-flex align-items-center gap-2 text-start border-0 w-100 py-3 px-3"
                [class.bg-1]="selectedId() === field.id"
                [class.bg-transparent]="selectedId() !== field.id"
                style="border-radius: var(--radius); cursor: pointer"
                (click)="selectedId.set(field.id)"
              >
                <svg lucideGripVertical [size]="14" class="fg-3" aria-hidden="true"></svg>
                <span class="flex-grow-1">
                  <span class="d-block fw-medium">{{ field.label }}</span>
                  <span class="small fg-3 text-capitalize">{{ field.type }}</span>
                </span>
                @if (field.required) {
                  <span sbBadge>Required</span>
                }
              </button>
            }
          </section>
        </div>

        <div sbCol [span]="12" [lg]="4">
          <section class="border p-3 d-flex flex-column gap-3" style="border-radius: var(--radius)">
            <p class="small fg-3 text-uppercase mb-0" style="letter-spacing: 0.06em">Field settings</p>
            <sb-field>
              <label sbFieldLabel for="field-label">Label</label>
              <input sbInput id="field-label" [value]="selected().label" (input)="setLabel($event)" />
            </sb-field>
            <sb-field>
              <label sbFieldLabel>Type</label>
              <sb-select [value]="selected().type" (valueChange)="setType($event)">
                <button sbSelectTrigger aria-label="Field type">
                  <span sbSelectValue></span>
                </button>
                <div sbSelectContent>
                  <button sbSelectItem value="text">Short text</button>
                  <button sbSelectItem value="select">Dropdown</button>
                  <button sbSelectItem value="checkbox">Checkbox</button>
                </div>
              </sb-select>
            </sb-field>
            <sb-field orientation="horizontal" class="align-items-center justify-content-between">
              <label sbFieldLabel for="field-required" class="mb-0">Required</label>
              <sb-switch
                inputId="field-required"
                [checked]="selected().required"
                (checkedChange)="updateSelected({ required: $event })"
              />
            </sb-field>
          </section>
        </div>
      </div>
    </main>
  `,
})
export class BuilderPage {
  protected readonly palette = palette;
  protected readonly fields = signal<BuilderField[]>([
    { id: "1", type: "text", label: "Full name", required: true },
    { id: "2", type: "select", label: "Role", required: false },
  ]);
  protected readonly selectedId = signal("1");
  protected readonly selected = computed(() => this.fields().find((f) => f.id === this.selectedId()) ?? this.fields()[0]);

  protected addField(type: FieldType) {
    const id = String(++nextId);
    const field: BuilderField = {
      id,
      type,
      label: type === "text" ? "Untitled text" : type === "select" ? "Untitled select" : "Untitled checkbox",
      required: false,
    };
    this.fields.update((prev) => [...prev, field]);
    this.selectedId.set(id);
  }

  protected updateSelected(patch: Partial<BuilderField>) {
    const id = this.selected().id;
    this.fields.update((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  }

  protected setLabel(event: Event) {
    this.updateSelected({ label: (event.target as HTMLInputElement).value });
  }

  protected setType(type: string | undefined) {
    if (type) this.updateSelected({ type: type as FieldType });
  }
}
