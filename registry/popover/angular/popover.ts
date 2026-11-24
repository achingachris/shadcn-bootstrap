import { Component, Directive, computed, inject, input } from "@angular/core";

let nextId = 0;

/**
 * <sb-popover>
 *   <button sbButton variant="outline" sbPopoverTrigger>Open popover</button>
 *   <sb-popover-content align="start">…</sb-popover-content>
 * </sb-popover>
 * A native popover: the browser opens it from the trigger's popovertarget, closes it on Escape or an
 * outside click, and CSS anchor positioning places it. The content must come straight after the trigger.
 */
@Component({ selector: "sb-popover", host: { "data-slot": "popover" }, template: "<ng-content />" })
export class SbPopover {
  readonly id = input(`sb-popover-${nextId++}`);
}

@Directive({
  selector: "[sbPopoverTrigger]",
  host: { "data-slot": "popover-trigger", "[attr.popovertarget]": "popover.id()" },
})
export class SbPopoverTrigger {
  protected readonly popover = inject(SbPopover);
}

@Component({
  selector: "sb-popover-content",
  host: {
    class: "popover",
    popover: "auto",
    "data-slot": "popover-content",
    "[id]": "popover.id()",
    "[attr.data-side]": "side() === 'bottom' ? null : side()",
    "[attr.data-align]": "align() === 'center' ? null : align()",
    "[style.--sb-popover-offset]": "offset()",
  },
  template: "<ng-content />",
})
export class SbPopoverContent {
  protected readonly popover = inject(SbPopover);
  readonly side = input<"top" | "right" | "bottom" | "left">("bottom");
  readonly align = input<"start" | "center" | "end">("center");
  /** Gap to the trigger in px (default 4). */
  readonly sideOffset = input<number>();
  protected readonly offset = computed(() => {
    const value = this.sideOffset();
    return value === undefined ? null : `${value}px`;
  });
}

@Component({ selector: "sb-popover-header", host: { class: "popover-header", "data-slot": "popover-header" }, template: "<ng-content />" })
export class SbPopoverHeader {}

@Component({ selector: "sb-popover-title", host: { class: "popover-title", "data-slot": "popover-title" }, template: "<ng-content />" })
export class SbPopoverTitle {}

@Component({ selector: "sb-popover-description", host: { class: "popover-description", "data-slot": "popover-description" }, template: "<ng-content />" })
export class SbPopoverDescription {}

export const SbPopoverImports = [SbPopover, SbPopoverTrigger, SbPopoverContent, SbPopoverHeader, SbPopoverTitle, SbPopoverDescription] as const;
