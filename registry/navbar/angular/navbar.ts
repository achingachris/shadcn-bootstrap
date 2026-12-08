import { Component, Directive, booleanAttribute, computed, inject, input } from "@angular/core";

let nextId = 0;

/**
 * A site header on Bootstrap's .navbar. Below the `expand` breakpoint (a container query on the
 * navbar's own width) <dialog sbNavbarContent> is a drawer that <button sbNavbarToggle> opens
 * (Bootstrap's Drawer plugin, data-bs-toggle="drawer"); from the breakpoint up, Bootstrap lays it
 * out inline. These parts only link the toggle and the drawer by id.
 *
 * <nav sbNavbar aria-label="Main" expand="md" sticky>
 *   <button sbNavbarToggle></button>
 *   <a sbNavbarBrand routerLink="/">Acme Inc</a>
 *   <dialog sbNavbarContent heading="Acme Inc">
 *     <ul sbNavbarNav>
 *       <li sbNavbarItem><a sbNavbarLink active href="/">Dashboard</a></li>
 *     </ul>
 *   </dialog>
 *   <sb-navbar-actions>…</sb-navbar-actions>
 * </nav>
 */
export type NavbarExpand = "sm" | "md" | "lg" | "xl" | "2xl" | "always" | "never";

export function navbarExpandClass(expand: NavbarExpand): string {
  if (expand === "always") return "navbar-expand";
  if (expand === "never") return "";
  return `${expand}:navbar-expand`;
}

@Component({
  selector: "nav[sbNavbar]",
  host: { "data-slot": "navbar", "[class]": "classes()" },
  template: `<div data-slot="navbar-container" class="container-fluid"><ng-content /></div>`,
})
export class SbNavbar {
  /** Width of the navbar (not the viewport) from which the links show inline. "never": always a drawer. */
  readonly expand = input<NavbarExpand>("md");
  /** Stick to the top while the page scrolls, translucent with a blur. */
  readonly sticky = input(false, { transform: booleanAttribute });
  /** id of the drawer the toggle opens. */
  readonly id = `sb-navbar-${nextId++}`;
  protected readonly classes = computed(() =>
    ["navbar", navbarExpandClass(this.expand()), this.sticky() ? "navbar-sticky" : ""].filter(Boolean).join(" "),
  );
}

/** <a sbNavbarBrand href="/"> or <a sbNavbarBrand routerLink="/"> */
@Directive({ selector: "a[sbNavbarBrand]", host: { class: "navbar-brand", "data-slot": "navbar-brand" } })
export class SbNavbarBrand {}

/** Opens the drawer below the expand breakpoint; hidden from it up. Content replaces the menu icon. */
@Component({
  selector: "button[sbNavbarToggle]",
  host: {
    type: "button",
    class: "btn btn-text btn-icon navbar-toggler",
    "data-slot": "navbar-toggle",
    "data-bs-toggle": "drawer",
    "aria-haspopup": "dialog",
    "aria-label": "Toggle navigation",
    "[attr.data-bs-target]": "navbar ? '#' + navbar.id : null",
    "[attr.aria-controls]": "navbar?.id",
  },
  template: `<ng-content><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16" /><path d="M4 18h16" /><path d="M4 6h16" /></svg></ng-content>`,
})
export class SbNavbarToggle {
  protected readonly navbar = inject(SbNavbar, { optional: true });
}

/**
 * The links and anything else that moves into the drawer on small widths. `side`: the side the
 * drawer opens from (logical, so "left" flips under dir="rtl"). `heading`: the drawer's title,
 * hidden once the navbar expands.
 */
@Component({
  selector: "dialog[sbNavbarContent]",
  host: {
    "data-slot": "navbar-content",
    "[class]": "classes()",
    "[attr.id]": "navbar?.id",
    "[attr.aria-labelledby]": "navbar ? navbar.id + '-title' : null",
  },
  template: `<div class="drawer-header"><h2 class="drawer-title" [attr.id]="navbar ? navbar.id + '-title' : null">{{ heading() }}</h2></div>
    <div class="drawer-body"><ng-content /></div>
    <button type="button" class="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>`,
})
export class SbNavbarContent {
  readonly side = input<"left" | "right">("left");
  readonly heading = input("Menu");
  protected readonly navbar = inject(SbNavbar, { optional: true });
  protected readonly classes = computed(() => `drawer navbar-content ${this.side() === "right" ? "drawer-end" : "drawer-start"}`);
}

/** <ul sbNavbarNav> */
@Directive({ selector: "ul[sbNavbarNav]", host: { class: "nav navbar-nav", "data-slot": "navbar-nav" } })
export class SbNavbarNav {}

/** <li sbNavbarItem> */
@Directive({ selector: "li[sbNavbarItem]", host: { class: "nav-item", "data-slot": "navbar-item" } })
export class SbNavbarItem {}

/** `active` marks the current page (foreground color, aria-current="page"). */
@Directive({
  selector: "a[sbNavbarLink]",
  host: {
    class: "nav-link",
    "data-slot": "navbar-link",
    "[class.active]": "active()",
    "[attr.data-active]": "active() || null",
    "[attr.aria-current]": "active() ? 'page' : null",
  },
})
export class SbNavbarLink {
  readonly active = input(false, { transform: booleanAttribute });
}

/** The end of the row (search, theme switch, user menu). Stays outside the drawer. */
@Component({ selector: "sb-navbar-actions", host: { class: "navbar-actions", "data-slot": "navbar-actions" }, template: "<ng-content />" })
export class SbNavbarActions {}

export const SbNavbarImports = [
  SbNavbar,
  SbNavbarBrand,
  SbNavbarToggle,
  SbNavbarContent,
  SbNavbarNav,
  SbNavbarItem,
  SbNavbarLink,
  SbNavbarActions,
] as const;
