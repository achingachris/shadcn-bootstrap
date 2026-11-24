import { Component, Directive, input } from "@angular/core";

/** <fieldset sbFieldSet> */
@Directive({ selector: "fieldset[sbFieldSet]", host: { class: "field-set", "data-slot": "field-set" } })
export class SbFieldSet {}

/** <legend sbFieldLegend variant="label"> */
@Directive({
  selector: "legend[sbFieldLegend]",
  host: {
    class: "field-legend",
    "data-slot": "field-legend",
    "[attr.data-variant]": "variant()",
    "[class.field-legend-label]": "variant() === 'label'",
  },
})
export class SbFieldLegend {
  readonly variant = input<"legend" | "label">("legend");
}

@Component({ selector: "sb-field-group", host: { class: "field-group", "data-slot": "field-group" }, template: "<ng-content />" })
export class SbFieldGroup {}

/** <sb-field orientation="horizontal"> */
@Component({
  selector: "sb-field",
  host: {
    class: "form-field",
    role: "group",
    "data-slot": "field",
    "[attr.data-orientation]": "orientation()",
    "[class.form-field-horizontal]": "orientation() === 'horizontal'",
  },
  template: "<ng-content />",
})
export class SbField {
  readonly orientation = input<"vertical" | "horizontal">("vertical");
}

@Component({ selector: "sb-field-content", host: { class: "form-field-content", "data-slot": "field-content" }, template: "<ng-content />" })
export class SbFieldContent {}

/** <label sbFieldLabel for="…"> */
@Directive({ selector: "label[sbFieldLabel]", host: { class: "form-label", "data-slot": "field-label" } })
export class SbFieldLabel {}

@Component({ selector: "sb-field-title", host: { class: "field-title", "data-slot": "field-title" }, template: "<ng-content />" })
export class SbFieldTitle {}

@Component({ selector: "sb-field-description", host: { class: "form-text", "data-slot": "field-description" }, template: "<ng-content />" })
export class SbFieldDescription {}

@Component({
  selector: "sb-field-separator",
  host: { class: "field-separator", role: "separator", "data-slot": "field-separator" },
  template: "<span><ng-content /></span>",
})
export class SbFieldSeparator {}

/** Render it only when there is an error: @if (form.controls.email.errors) { <sb-field-error>…</sb-field-error> } */
@Component({ selector: "sb-field-error", host: { class: "field-error", role: "alert", "data-slot": "field-error" }, template: "<ng-content />" })
export class SbFieldError {}

export const SbFieldImports = [
  SbFieldSet, SbFieldLegend, SbFieldGroup, SbField, SbFieldContent, SbFieldLabel,
  SbFieldTitle, SbFieldDescription, SbFieldSeparator, SbFieldError,
] as const;
