import { Component, Directive, computed, inject, input } from "@angular/core";

export type DrawerDirection = "top" | "bottom" | "left" | "right";

let nextId = 0;

/**
 * <sb-drawer direction="bottom">
 *   <button sbButton variant="outline" sbDrawerTrigger>Open Drawer</button>
 *   <dialog sbDrawerContent>
 *     <sb-drawer-header>
 *       <h2 sbDrawerTitle>Move Goal</h2>
 *       <p sbDrawerDescription>Set your daily activity goal.</p>
 *     </sb-drawer-header>
 *     <sb-drawer-footer><button sbButton sbDrawerClose variant="outline">Cancel</button></sb-drawer-footer>
 *   </dialog>
 * </sb-drawer>
 * Bootstrap's Drawer plugin opens and closes it (Escape, backdrop click, swipe to dismiss).
 * Open from code with bootstrap.Drawer.getOrCreateInstance("#" + id).show().
 */
@Component({
  selector: "sb-drawer",
  host: { "data-slot": "drawer", style: "display: contents" },
  template: "<ng-content />",
})
export class SbDrawer {
  readonly id = input(`sb-drawer-${nextId++}`);
  readonly direction = input<DrawerDirection>("bottom");
}

@Directive({
  selector: "[sbDrawerTrigger]",
  host: {
    "data-slot": "drawer-trigger",
    "data-bs-toggle": "drawer",
    "aria-haspopup": "dialog",
    "[attr.data-bs-target]": "drawer ? '#' + drawer.id() : null",
    "[attr.aria-controls]": "drawer?.id()",
  },
})
export class SbDrawerTrigger {
  protected readonly drawer = inject(SbDrawer, { optional: true });
}

@Directive({
  selector: "[sbDrawerClose]",
  host: { "data-slot": "drawer-close", "data-bs-dismiss": "drawer" },
})
export class SbDrawerClose {}

@Component({
  selector: "dialog[sbDrawerContent]",
  host: {
    class: "drawer",
    "data-slot": "drawer-content",
    "[attr.data-direction]": "direction()",
    // left/right map to Bootstrap's logical start/end, so they swap sides under dir="rtl".
    "[class.drawer-top]": "direction() === 'top'",
    "[class.drawer-bottom]": "direction() === 'bottom'",
    "[class.drawer-start]": "direction() === 'left'",
    "[class.drawer-end]": "direction() === 'right'",
    "[attr.id]": "drawer?.id()",
    "[attr.aria-labelledby]": "drawer ? drawer.id() + '-title' : null",
    "[attr.aria-describedby]": "drawer ? drawer.id() + '-description' : null",
  },
  template: `<div class="drawer-handle" aria-hidden="true"></div><ng-content />`,
})
export class SbDrawerContent {
  protected readonly drawer = inject(SbDrawer, { optional: true });
  protected readonly direction = computed(() => this.drawer?.direction() ?? "bottom");
}

@Component({
  selector: "sb-drawer-header",
  host: { class: "drawer-header", "data-slot": "drawer-header" },
  template: "<ng-content />",
})
export class SbDrawerHeader {}

@Component({
  selector: "sb-drawer-footer",
  host: { class: "drawer-footer", "data-slot": "drawer-footer" },
  template: "<ng-content />",
})
export class SbDrawerFooter {}

@Directive({
  selector: "[sbDrawerTitle]",
  host: { class: "drawer-title", "data-slot": "drawer-title", "[attr.id]": "drawer ? drawer.id() + '-title' : null" },
})
export class SbDrawerTitle {
  protected readonly drawer = inject(SbDrawer, { optional: true });
}

@Directive({
  selector: "[sbDrawerDescription]",
  host: {
    class: "drawer-description",
    "data-slot": "drawer-description",
    "[attr.id]": "drawer ? drawer.id() + '-description' : null",
  },
})
export class SbDrawerDescription {
  protected readonly drawer = inject(SbDrawer, { optional: true });
}

export const SbDrawerImports = [
  SbDrawer,
  SbDrawerTrigger,
  SbDrawerClose,
  SbDrawerContent,
  SbDrawerHeader,
  SbDrawerFooter,
  SbDrawerTitle,
  SbDrawerDescription,
] as const;
