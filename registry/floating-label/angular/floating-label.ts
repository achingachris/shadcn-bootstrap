import { Component, booleanAttribute, input } from "@angular/core";

/**
 * <sb-floating-label>
 *   <label for="email">Email</label>
 *   <input sbInput id="email" type="email" placeholder="name@example.com" />
 * </sb-floating-label>
 * The label comes first (screen readers read it before the value), then one sbInput, sbTextarea or
 * sbNativeSelect. Inputs need a non-empty placeholder: the CSS floats the label with :placeholder-shown.
 * alwaysFloat keeps the label floated and the placeholder visible, even when the field is empty.
 */
@Component({
  selector: "sb-floating-label",
  host: {
    class: "form-floating",
    "data-slot": "floating-label",
    "[class.form-floating-always]": "alwaysFloat()",
  },
  template: "<ng-content />",
})
export class SbFloatingLabel {
  readonly alwaysFloat = input(false, { transform: booleanAttribute });
}
