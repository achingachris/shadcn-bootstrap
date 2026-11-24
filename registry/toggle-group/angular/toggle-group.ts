import { Component, Directive, computed, input, numberAttribute } from "@angular/core";
import { toggleVariants, type ToggleSize, type ToggleVariant } from "./toggle";

/**
 * <sb-toggle-group aria-label="Text alignment" [spacing]="0">
 *   <label sbToggleGroupItem><input type="radio" name="align" value="left" [(ngModel)]="align">Left</label>
 * </sb-toggle-group>
 * Items wrap a native radio (single choice) or checkbox (multiple), so forms work as usual.
 * `spacing` is the gap between items in 0.25rem steps (default 2); 0 joins them into one control.
 */
@Component({
  selector: "sb-toggle-group",
  host: {
    class: "toggle-group",
    role: "group",
    "data-slot": "toggle-group",
    "[attr.data-spacing]": "spacing()",
    "[class.btn-group]": "spacing() === 0",
    "[style.--sb-toggle-group-spacing]": "spacing() !== 0 && spacing() !== 2 ? spacing() : null",
  },
  template: "<ng-content />",
})
export class SbToggleGroup {
  readonly spacing = input(2, { transform: numberAttribute });
}

@Directive({ selector: "label[sbToggleGroupItem]", host: { "data-slot": "toggle-group-item", "[class]": "classes()" } })
export class SbToggleGroupItem {
  readonly variant = input<ToggleVariant>("default");
  readonly size = input<ToggleSize>("default");
  protected readonly classes = computed(() => `${toggleVariants({ variant: this.variant(), size: this.size() })} btn-check`);
}

export const SbToggleGroupImports = [SbToggleGroup, SbToggleGroupItem] as const;
