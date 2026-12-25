import { Component, DestroyRef, Directive, ElementRef, afterNextRender, booleanAttribute, computed, inject, input } from "@angular/core";
import { connectDialog } from "./dialog-behavior";

let nextId = 0;

/**
 * A site header on Bootstrap's .navbar. Below the `expand` breakpoint <div sbNavbarContent> is a
 * drawer that <button sbNavbarToggle> opens (Bootstrap's Offcanvas plugin, data-bs-toggle="offcanvas");
 * from the breakpoint up, Bootstrap lays it out inline. These parts only link the two by id.
 *
 * <nav sbNavbar aria-label="Main" expand="md" sticky>
 *   <button sbNavbarToggle></button>
 *   <a sbNavbarBrand routerLink="/">Acme Inc</a>
 *   <div sbNavbarContent heading="Acme Inc">
 *     <ul sbNavbarNav>
 *       <li sbNavbarItem><a sbNavbarLink active href="/">Dashboard</a></li>
 *     </ul>
 *   </div>
 *   <sb-navbar-actions>…</sb-navbar-actions>
 * </nav>
 */
export type NavbarExpand = "sm" | "md" | "lg" | "xl" | "2xl" | "always" | "never";

export function navbarExpandClass(expand: NavbarExpand): string {
  if (expand === "always") return "navbar-expand";
  if (expand === "never") return "";
  return `navbar-expand-${expand === "2xl" ? "xxl" : expand}`;
}

@Component({
  selector: "nav[sbNavbar]",
  host: { "data-slot": "navbar", "[class]": "classes()" },
  template: `<div data-slot="navbar-container" class="container-fluid"><ng-content /></div>`,
})
export class SbNavbar {
  /** Bootstrap breakpoint from which the links show inline. "never": always a drawer. */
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
    "data-bs-toggle": "offcanvas",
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
  selector: "div[sbNavbarContent], dialog[sbNavbarContent]",
  host: {
    "data-slot": "navbar-content",
    tabindex: "-1",
    "[class]": "classes()",
    "[attr.id]": "navbar?.id",
    "[attr.aria-labelledby]": "navbar ? navbar.id + '-title' : null",
  },
  template: `<div class="offcanvas-header">
      <h2 class="offcanvas-title" [attr.id]="navbar ? navbar.id + '-title' : null">{{ heading() }}</h2>
      <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>
    <div class="offcanvas-body"><ng-content /></div>`,
})
export class SbNavbarContent {
  readonly side = input<"left" | "right">("left");
  readonly heading = input("Menu");
  protected readonly navbar = inject(SbNavbar, { optional: true });
  protected readonly classes = computed(() => `offcanvas navbar-content ${this.side() === "right" ? "offcanvas-end" : "offcanvas-start"}`);

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(connectDialog(el)));
  }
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
