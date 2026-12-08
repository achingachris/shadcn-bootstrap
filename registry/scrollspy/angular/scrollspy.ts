import { DestroyRef, Directive, ElementRef, afterNextRender, booleanAttribute, computed, inject, input } from "@angular/core";
import type { ScrollSpy as BootstrapScrollSpy } from "bootstrap";

/**
 * An "On this page" table of contents. Bootstrap's ScrollSpy watches the sections the links point
 * to (#ids) and marks the link of the one in view with .active. It runs on the element that
 * scrolls: the page by default, or `container` (a selector or an element) for a scrolling box.
 * The options are read once, when it starts.
 *
 * <div #content class="overflow-auto" style="height: 20rem">…<h2 id="intro">…</h2>…</div>
 * <nav sbScrollspy [container]="content" smoothScroll aria-labelledby="toc-title">
 *   <p sbScrollspyTitle id="toc-title">On this page</p>
 *   <a sbScrollspyLink href="#intro">Introduction</a>
 *   <a sbScrollspyLink href="#setup" [depth]="2">Setup</a>
 * </nav>
 */
@Directive({ selector: "nav[sbScrollspy]", host: { class: "nav scrollspy", "data-slot": "scrollspy" } })
export class SbScrollspy {
  /** The element that scrolls: a CSS selector or an element. Default: the page. */
  readonly container = input<string | HTMLElement | null>(null);
  /** Where the activation line sits: "12%" (Bootstrap's default) or "96px" (below a sticky header). */
  readonly topMargin = input<string>();
  /** Scroll smoothly to a section when its link is clicked. */
  readonly smoothScroll = input(false, { transform: booleanAttribute });

  constructor() {
    const target: HTMLElement = inject(ElementRef).nativeElement;
    let instance: BootstrapScrollSpy | undefined;
    let destroyed = false;
    // Bootstrap's JS is ESM and reads `document`, so it loads in the browser, after render.
    afterNextRender(async () => {
      const container = this.container();
      const scroller = typeof container === "string" ? document.querySelector<HTMLElement>(container) : (container ?? document.body);
      const topMargin = this.topMargin();
      const { ScrollSpy } = await import("bootstrap");
      if (destroyed || !scroller) return;
      instance = ScrollSpy.getOrCreateInstance(scroller, { target, smoothScroll: this.smoothScroll(), ...(topMargin ? { topMargin } : {}) });
    });
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      instance?.dispose();
    });
  }
}

/** <p sbScrollspyTitle> */
@Directive({ selector: "p[sbScrollspyTitle]", host: { class: "scrollspy-title", "data-slot": "scrollspy-title" } })
export class SbScrollspyTitle {}

/** A link to a section: href="#section-id". `depth` 2 and 3 indent it (nested headings). */
@Directive({
  selector: "a[sbScrollspyLink]",
  host: { class: "nav-link scrollspy-link", "data-slot": "scrollspy-link", "[attr.data-depth]": "dataDepth()" },
})
export class SbScrollspyLink {
  readonly depth = input<1 | 2 | 3>(1);
  protected readonly dataDepth = computed(() => (this.depth() > 1 ? this.depth() : null));
}

export const SbScrollspyImports = [SbScrollspy, SbScrollspyTitle, SbScrollspyLink] as const;
