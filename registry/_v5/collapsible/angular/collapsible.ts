import { DestroyRef, Directive, ElementRef, afterRenderEffect, booleanAttribute, computed, inject, input, model, signal } from "@angular/core";

let nextId = 0;

/** type="button" on a <button> host unless one is given, so it doesn't submit a surrounding form. */
function defaultButtonType(type: () => string | undefined) {
  const host: HTMLElement = inject(ElementRef).nativeElement;
  return computed(() => type() ?? (host.tagName === "BUTTON" ? "button" : null));
}

/**
 * <div sbCollapsible [(open)]="open">
 *   <button sbButton variant="ghost" size="icon-sm" sbCollapsibleTrigger>…</button>
 *   <div sbCollapsibleContent>…</div>
 * </div>
 * Bootstrap's Collapse plugin opens and closes the content (data-bs-toggle="collapse" on the trigger);
 * a click changes `open` first, and sbCollapsibleContent then plays the change. Put sbCollapsibleTrigger on any element (shadcn's asChild).
 */
@Directive({
  selector: "[sbCollapsible]",
  host: { class: "collapsible", "data-slot": "collapsible", "[attr.data-state]": "open() ? 'open' : 'closed'" },
})
export class SbCollapsible {
  readonly open = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly contentId = `sb-collapsible-${nextId++}`;

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    const listener = (event: Event) => {
      // Nested collapsibles bubble their events through this one; only follow our own content.
      if ((event.target as HTMLElement).id !== this.contentId) return;
      const next = event.type.startsWith("show");
      // Already what `open` says: this is sbCollapsibleContent playing it.
      if (next === this.open()) return;
      event.preventDefault();
      this.open.set(next);
    };
    el.addEventListener("show.bs.collapse", listener);
    el.addEventListener("hide.bs.collapse", listener);
    inject(DestroyRef).onDestroy(() => {
      el.removeEventListener("show.bs.collapse", listener);
      el.removeEventListener("hide.bs.collapse", listener);
    });
  }
}

@Directive({
  selector: "[sbCollapsibleTrigger]",
  host: {
    "data-slot": "collapsible-trigger",
    "data-bs-toggle": "collapse",
    "[attr.data-bs-target]": "'#' + collapsible.contentId",
    "[attr.aria-controls]": "collapsible.contentId",
    "[attr.aria-expanded]": "collapsible.open()",
    "[attr.data-state]": "collapsible.open() ? 'open' : 'closed'",
    "[attr.disabled]": "collapsible.disabled() || null",
    "[attr.type]": "buttonType()",
  },
})
export class SbCollapsibleTrigger {
  readonly type = input<string>();
  protected readonly buttonType = defaultButtonType(this.type);
  protected readonly collapsible = inject(SbCollapsible);
}

@Directive({
  selector: "[sbCollapsibleContent]",
  host: {
    class: "collapse",
    "data-slot": "collapsible-content",
    "[id]": "collapsible.contentId",
    "[class.show]": "shown() ?? collapsible.open()",
    "[attr.data-state]": "collapsible.open() ? 'open' : 'closed'",
    "(shown.bs.collapse)": "settle($event, true)",
    "(hidden.bs.collapse)": "settle($event, false)",
  },
})
export class SbCollapsibleContent {
  protected readonly collapsible = inject(SbCollapsible);
  // Bootstrap swaps the classes itself while it animates, so `.show` follows once it is done.
  protected readonly shown = signal<boolean | undefined>(undefined);
  private readonly el: HTMLElement = inject(ElementRef).nativeElement;

  constructor() {
    // Bootstrap's JS reads `document`, so it loads in the browser. It ignores calls while it
    // animates: when `shown` settles on the wrong side, this runs again.
    afterRenderEffect(async (onCleanup) => {
      const open = this.collapsible.open();
      const shown = this.shown();
      if (shown === undefined) this.shown.set(open);
      if (shown === undefined || shown === open) return;
      let canceled = false;
      onCleanup(() => (canceled = true));
      const { Collapse } = await import("bootstrap");
      if (!canceled) Collapse.getOrCreateInstance(this.el, { toggle: false })[open ? "show" : "hide"]();
    });
    inject(DestroyRef).onDestroy(async () => {
      if (this.shown() === undefined) return;
      const { Collapse } = await import("bootstrap");
      const dispose = () => Collapse.getInstance(this.el)?.dispose();
      // Bootstrap still finishes an animation after the element is gone, and needs its instance for that.
      if (!this.el.classList.contains("collapsing")) return dispose();
      this.el.addEventListener("shown.bs.collapse", dispose);
      this.el.addEventListener("hidden.bs.collapse", dispose);
    });
  }

  protected settle(event: Event, shown: boolean) {
    if (event.target === this.el) this.shown.set(shown);
  }
}

export const SbCollapsibleImports = [SbCollapsible, SbCollapsibleTrigger, SbCollapsibleContent] as const;
