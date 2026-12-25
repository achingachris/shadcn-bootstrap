import { Component, DestroyRef, Directive, ElementRef, afterNextRender, booleanAttribute, inject, input, model } from "@angular/core";
import { connectMenu } from "./dropdown-menu-behavior";

// Bootstrap 5's Dropdown opens, closes and positions the menu; dropdown-menu-behavior.ts adds
// submenus and arrow keys.
//
// <sb-dropdown-menu>
//   <button type="button" sbButton variant="outline" sbDropdownMenuTrigger>Open</button>
//   <sb-dropdown-menu-content style="width: 14rem">
//     <sb-dropdown-menu-label>My Account</sb-dropdown-menu-label>
//     <button type="button" sbDropdownMenuItem>Profile <sb-dropdown-menu-shortcut>⇧⌘P</sb-dropdown-menu-shortcut></button>
//   </sb-dropdown-menu-content>
// </sb-dropdown-menu>

@Component({ selector: "sb-dropdown-menu", host: { class: "dropdown dropdown-contents", "data-slot": "dropdown-menu" }, template: "<ng-content />" })
export class SbDropdownMenu {
  constructor() {
    const root = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(connectMenu(root)));
  }
}

/** Placement and offset go here: data-bs-placement="bottom-end", data-bs-offset="0,4". */
@Directive({
  selector: "button[sbDropdownMenuTrigger], a[sbDropdownMenuTrigger]",
  host: { "data-slot": "dropdown-menu-trigger", "data-bs-toggle": "dropdown", "aria-haspopup": "menu", "aria-expanded": "false" },
})
export class SbDropdownMenuTrigger {}

@Component({ selector: "sb-dropdown-menu-content", host: { class: "dropdown-menu", role: "menu", "data-slot": "dropdown-menu-content" }, template: "<ng-content />" })
export class SbDropdownMenuContent {}

@Component({
  selector: "sb-dropdown-menu-label",
  host: { class: "dropdown-header", "data-slot": "dropdown-menu-label", "[class.menu-item-inset]": "inset()", "[attr.data-inset]": "inset() || null" },
  template: "<ng-content />",
})
export class SbDropdownMenuLabel {
  readonly inset = input(false, { transform: booleanAttribute });
}

/**
 * <button type="button" sbDropdownMenuItem variant="destructive" inset>, or on an <a> for a link item.
 * `disabled` works on both: a link can't be :disabled, so it gets .disabled + aria-disabled, which
 * style it and make Bootstrap's keyboard navigation skip it.
 */
@Directive({
  selector: "button[sbDropdownMenuItem], a[sbDropdownMenuItem]",
  host: {
    class: "dropdown-item",
    role: "menuitem",
    "data-slot": "dropdown-menu-item",
    "[class.menu-item-inset]": "inset()",
    "[class.text-danger]": "variant() === 'destructive'",
    "[class.disabled]": "isLink && disabled()",
    "[attr.data-inset]": "inset() || null",
    "[attr.data-variant]": "variant()",
    "[attr.disabled]": "!isLink && disabled() ? '' : null",
    "[attr.aria-disabled]": "isLink && disabled() ? 'true' : null",
  },
})
export class SbDropdownMenuItem {
  readonly inset = input(false, { transform: booleanAttribute });
  readonly variant = input<"default" | "destructive">("default");
  readonly disabled = input(false, { transform: booleanAttribute });
  protected readonly isLink = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName === "A";
}

/** <button type="button" sbDropdownMenuCheckboxItem [(checked)]="showStatusBar">Status Bar</button> */
@Component({
  selector: "button[sbDropdownMenuCheckboxItem]",
  host: {
    class: "dropdown-item",
    role: "menuitemcheckbox",
    "data-slot": "dropdown-menu-checkbox-item",
    "[attr.type]": "type()",
    "[attr.aria-checked]": "checked()",
    "(click)": "checked.set(!checked())",
  },
  template: `<span class="menu-item-indicator"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span><ng-content />`,
})
export class SbDropdownMenuCheckboxItem {
  readonly type = input("button");
  readonly checked = model(false);
}

/**
 * <ng-container sbDropdownMenuRadioGroup [(value)]="position"> … radio items … </ng-container>
 */
@Directive({ selector: "[sbDropdownMenuRadioGroup]" })
export class SbDropdownMenuRadioGroup {
  readonly value = model<string | undefined>(undefined);
}

/** <button type="button" sbDropdownMenuRadioItem value="top">Top</button> inside a sbDropdownMenuRadioGroup. */
@Component({
  selector: "button[sbDropdownMenuRadioItem]",
  host: {
    class: "dropdown-item",
    role: "menuitemradio",
    "data-slot": "dropdown-menu-radio-item",
    "[attr.type]": "type()",
    "[attr.value]": "value()",
    "[attr.aria-checked]": "group?.value() === value()",
    "(click)": "select()",
  },
  template: `<span class="menu-item-indicator"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg></span><ng-content />`,
})
export class SbDropdownMenuRadioItem {
  readonly type = input("button");
  readonly value = input.required<string>();
  protected readonly group = inject(SbDropdownMenuRadioGroup, { optional: true });

  protected select() {
    this.group?.value.set(this.value());
  }
}

@Component({ selector: "sb-dropdown-menu-shortcut", host: { class: "menu-shortcut", "data-slot": "dropdown-menu-shortcut" }, template: "<ng-content />" })
export class SbDropdownMenuShortcut {}

@Directive({ selector: "hr[sbDropdownMenuSeparator]", host: { class: "dropdown-divider", "data-slot": "dropdown-menu-separator" } })
export class SbDropdownMenuSeparator {}

@Component({ selector: "sb-dropdown-menu-sub", host: { class: "submenu dropend", "data-slot": "dropdown-menu-sub" }, template: "<ng-content />" })
export class SbDropdownMenuSub {}

/** First child of sb-dropdown-menu-sub. */
@Directive({
  selector: "button[sbDropdownMenuSubTrigger]",
  host: {
    class: "dropdown-item",
    role: "menuitem",
    "data-slot": "dropdown-menu-sub-trigger",
    "data-bs-toggle": "dropdown",
    "aria-haspopup": "menu",
    "aria-expanded": "false",
    "[class.menu-item-inset]": "inset()",
    "[attr.data-inset]": "inset() || null",
  },
})
export class SbDropdownMenuSubTrigger {
  readonly inset = input(false, { transform: booleanAttribute });
}

@Component({ selector: "sb-dropdown-menu-sub-content", host: { class: "dropdown-menu", role: "menu", "data-slot": "dropdown-menu-sub-content" }, template: "<ng-content />" })
export class SbDropdownMenuSubContent {}

export const SbDropdownMenuImports = [
  SbDropdownMenu,
  SbDropdownMenuTrigger,
  SbDropdownMenuContent,
  SbDropdownMenuLabel,
  SbDropdownMenuItem,
  SbDropdownMenuCheckboxItem,
  SbDropdownMenuRadioGroup,
  SbDropdownMenuRadioItem,
  SbDropdownMenuShortcut,
  SbDropdownMenuSeparator,
  SbDropdownMenuSub,
  SbDropdownMenuSubTrigger,
  SbDropdownMenuSubContent,
] as const;
