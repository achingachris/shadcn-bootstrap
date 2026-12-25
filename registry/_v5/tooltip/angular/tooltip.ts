import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from "@angular/core";
import { connectTooltip } from "./tooltip-behavior";

/**
 * <button sbButton variant="outline" sbTooltip="Add to library" sbTooltipSide="bottom">Hover</button>
 * Bootstrap's JS builds the tooltip from these data-bs-* attributes. The text is plain text.
 */
@Directive({
  selector: "[sbTooltip]",
  host: {
    "data-slot": "tooltip-trigger",
    "data-bs-toggle": "tooltip",
    "[attr.data-bs-title]": "sbTooltip()",
    "[attr.data-bs-placement]": "sbTooltipSide() === 'top' ? null : sbTooltipSide()",
    "[attr.data-bs-offset]": "sbTooltipSideOffset() === undefined ? null : '0,' + sbTooltipSideOffset()",
    "[attr.data-bs-delay]": "sbTooltipDelay() ?? null",
    "[attr.data-bs-custom-class]": "sbTooltipClass() ?? null",
  },
})
export class SbTooltip {
  readonly sbTooltip = input.required<string>();
  /** Bootstrap placement (default top). */
  readonly sbTooltipSide = input<"top" | "right" | "bottom" | "left">("top");
  /** Gap to the trigger in px (Bootstrap's default is 6, arrow included). */
  readonly sbTooltipSideOffset = input<number>();
  /** ms before the tooltip opens and closes (default 0). */
  readonly sbTooltipDelay = input<number>();
  /** Extra classes for the tooltip element (Bootstrap's customClass). */
  readonly sbTooltipClass = input<string>();

  constructor() {
    const trigger = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(connectTooltip(trigger)));
  }
}
