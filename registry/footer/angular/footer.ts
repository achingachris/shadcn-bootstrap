import { Component, Directive } from "@angular/core";

/** <footer sbFooter> */
@Directive({ selector: "footer[sbFooter]", host: { class: "footer", "data-slot": "footer" } })
export class SbFooter {}

@Component({ selector: "sb-footer-content", host: { class: "footer-content", "data-slot": "footer-content" }, template: "<ng-content />" })
export class SbFooterContent {}

@Component({ selector: "sb-footer-brand", host: { class: "footer-brand", "data-slot": "footer-brand" }, template: "<ng-content />" })
export class SbFooterBrand {}

/** <p sbFooterDescription> */
@Directive({ selector: "p[sbFooterDescription]", host: { class: "footer-description", "data-slot": "footer-description" } })
export class SbFooterDescription {}

/** <nav sbFooterNav>, labeled "Footer". */
@Directive({ selector: "nav[sbFooterNav]", host: { class: "footer-nav", "aria-label": "Footer", "data-slot": "footer-nav" } })
export class SbFooterNav {}

@Component({ selector: "sb-footer-group", host: { class: "footer-group", "data-slot": "footer-group" }, template: "<ng-content />" })
export class SbFooterGroup {}

@Component({ selector: "sb-footer-group-label", host: { class: "footer-group-label", "data-slot": "footer-group-label" }, template: "<ng-content />" })
export class SbFooterGroupLabel {}

/** <ul sbFooterList> */
@Directive({ selector: "ul[sbFooterList]", host: { class: "footer-list", "data-slot": "footer-list" } })
export class SbFooterList {}

/** <a sbFooterLink href="…"> or <a sbFooterLink routerLink="…"> */
@Directive({ selector: "a[sbFooterLink]", host: { class: "footer-link", "data-slot": "footer-link" } })
export class SbFooterLink {}

@Component({ selector: "sb-footer-bottom", host: { class: "footer-bottom", "data-slot": "footer-bottom" }, template: "<ng-content />" })
export class SbFooterBottom {}

/** <p sbFooterCopyright> */
@Directive({ selector: "p[sbFooterCopyright]", host: { class: "footer-copyright", "data-slot": "footer-copyright" } })
export class SbFooterCopyright {}

export const SbFooterImports = [
  SbFooter, SbFooterContent, SbFooterBrand, SbFooterDescription, SbFooterNav,
  SbFooterGroup, SbFooterGroupLabel, SbFooterList, SbFooterLink, SbFooterBottom, SbFooterCopyright,
] as const;
