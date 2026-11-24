import { Directive } from "@angular/core";

/**
 * <div sbRadioGroup aria-label="Plan">
 *   <input type="radio" sbRadioGroupItem name="plan" value="pro" id="pro"> <label for="pro">Pro</label>
 * </div>
 * Native radios, so ngModel and reactive forms work as usual (give every item the same name).
 */
@Directive({ selector: "[sbRadioGroup]", host: { class: "radio-group", role: "radiogroup", "data-slot": "radio-group" } })
export class SbRadioGroup {}

@Directive({ selector: "input[type=radio][sbRadioGroupItem]", host: { class: "radio", "data-slot": "radio-group-item" } })
export class SbRadioGroupItem {}

export const SbRadioGroupImports = [SbRadioGroup, SbRadioGroupItem] as const;
