import { Component, Directive, computed, input } from "@angular/core";
import { buttonVariants, type ButtonVariant } from "./button";

/** <sb-input-group> <sb-input-group-addon>…</sb-input-group-addon> <input sbInput> </sb-input-group> */
@Component({ selector: "sb-input-group", host: { class: "input-group", role: "group", "data-slot": "input-group" }, template: "<ng-content />" })
export class SbInputGroup {}

/** Where the addon sits, whatever its place in the markup: before or after the input, or on its own row above or below. */
@Component({
  selector: "sb-input-group-addon",
  host: {
    class: "input-group-text",
    "data-slot": "input-group-addon",
    "[attr.data-align]": "align()",
    // A static align="…" would stay on the host as HTML's legacy align attribute (Blink and WebKit turn it into text-align).
    "[attr.align]": "null",
    "[class.input-group-text-block-start]": "align() === 'block-start'",
    "[class.input-group-text-block-end]": "align() === 'block-end'",
  },
  template: "<ng-content />",
})
export class SbInputGroupAddon {
  readonly align = input<"inline-start" | "inline-end" | "block-start" | "block-end">("inline-start");
}

/** <button sbInputGroupButton size="icon-xs">: a compact button for an addon, ghost by default. */
@Directive({
  selector: "button[sbInputGroupButton]",
  host: { type: "button", "data-slot": "button", "[attr.data-size]": "size()", "[class]": "classes()" },
})
export class SbInputGroupButton {
  readonly variant = input<ButtonVariant>("ghost");
  readonly size = input<"xs" | "sm" | "icon-xs" | "icon-sm">("xs");
  protected readonly classes = computed(
    () => `${buttonVariants({ variant: this.variant() })}${this.size().startsWith("icon") ? " btn-icon" : ""}`,
  );
}

/** <span sbInputGroupText>: text and icons inside an addon. */
@Directive({ selector: "span[sbInputGroupText]", host: { class: "input-group-label", "data-slot": "input-group-text" } })
export class SbInputGroupText {}

/** <input sbInputGroupInput>. Works with ngModel and reactive forms like any native input. */
@Directive({ selector: "input[sbInputGroupInput]", host: { class: "form-control", "data-slot": "input-group-control" } })
export class SbInputGroupInput {}

/** <textarea sbInputGroupTextarea>. Works with ngModel and reactive forms like any native textarea. */
@Directive({ selector: "textarea[sbInputGroupTextarea]", host: { class: "form-control", "data-slot": "input-group-control" } })
export class SbInputGroupTextarea {}

export const SbInputGroupImports = [
  SbInputGroup,
  SbInputGroupAddon,
  SbInputGroupButton,
  SbInputGroupText,
  SbInputGroupInput,
  SbInputGroupTextarea,
] as const;
