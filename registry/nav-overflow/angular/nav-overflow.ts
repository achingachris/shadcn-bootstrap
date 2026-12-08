import { Component, DestroyRef, Directive, ElementRef, afterNextRender, booleanAttribute, inject, input } from "@angular/core";
import type { NavOverflow as BootstrapNavOverflow } from "bootstrap";

/**
 * A row of nav links that never wraps: Bootstrap's NavOverflow measures the row (a ResizeObserver
 * on its own width) and moves the links that don't fit into the "More" menu, as menu items.
 *
 * <sb-nav-overflow aria-label="Project" moreLabel="More">
 *   <li sbNavOverflowItem keep><a sbNavOverflowLink active href="/overview">Overview</a></li>
 *   <li sbNavOverflowItem><a sbNavOverflowLink routerLink="/settings">Settings</a></li>
 * </sb-nav-overflow>
 */
@Component({
  selector: "sb-nav-overflow",
  host: {
    class: "nav-overflow",
    "data-slot": "nav-overflow",
    "data-bs-toggle": "nav-overflow",
    "[attr.data-bs-threshold]": "threshold() ?? null",
    "[attr.data-bs-collapse-below]": "collapseBelow() ?? null",
  },
  template: `<ul data-slot="nav-overflow-list" class="nav">
    <ng-content />
    <li data-slot="nav-overflow-more" class="nav-item nav-overflow-item">
      <button type="button" class="nav-link nav-overflow-toggle" data-bs-toggle="menu" data-bs-placement="bottom-end" aria-expanded="false">
        {{ moreLabel() }}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <div class="menu nav-overflow-menu"></div>
    </li>
  </ul>`,
})
export class SbNavOverflow {
  /** Text of the toggle that opens the menu of hidden links. */
  readonly moreLabel = input("More");
  /** Links that always stay visible, counted from the start. */
  readonly threshold = input<number>();
  /** Below this width (px, or a breakpoint name such as "md"), every link moves into the menu. */
  readonly collapseBelow = input<number | string>();

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    let instance: BootstrapNavOverflow | undefined;
    let destroyed = false;
    // Bootstrap's JS is ESM and reads `document`, so it loads in the browser, after render.
    afterNextRender(async () => {
      const { NavOverflow } = await import("bootstrap");
      if (destroyed) return;
      instance = NavOverflow.getOrCreateInstance(el);
    });
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      instance?.dispose();
    });
  }
}

/** `keep`: never move this link into the menu. */
@Directive({
  selector: "li[sbNavOverflowItem]",
  host: { class: "nav-item", "data-slot": "nav-overflow-item", "[class.nav-overflow-keep]": "keep()" },
})
export class SbNavOverflowItem {
  readonly keep = input(false, { transform: booleanAttribute });
}

/** `active` marks the current page (foreground color, aria-current="page"). */
@Directive({
  selector: "a[sbNavOverflowLink]",
  host: {
    class: "nav-link",
    "data-slot": "nav-overflow-link",
    "[class.active]": "active()",
    "[attr.data-active]": "active() || null",
    "[attr.aria-current]": "active() ? 'page' : null",
  },
})
export class SbNavOverflowLink {
  readonly active = input(false, { transform: booleanAttribute });
}

export const SbNavOverflowImports = [SbNavOverflow, SbNavOverflowItem, SbNavOverflowLink] as const;
