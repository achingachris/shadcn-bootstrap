import { Component, DestroyRef, Directive, ElementRef, afterNextRender, booleanAttribute, computed, inject, input } from "@angular/core";
import { connectDialog } from "./dialog-behavior";

let nextId = 0;

/** type="button" on a <button> host unless one is given, so it doesn't submit a surrounding form. */
function defaultButtonType(type: () => string | undefined) {
  const host: HTMLElement = inject(ElementRef).nativeElement;
  return computed(() => type() ?? (host.tagName === "BUTTON" ? "button" : null));
}

/**
 * <sb-dialog>
 *   <button sbButton variant="outline" sbDialogTrigger>Open</button>
 *   <dialog sbDialogContent>
 *     <sb-dialog-header>
 *       <h2 sbDialogTitle>Edit profile</h2>
 *       <p sbDialogDescription>…</p>
 *     </sb-dialog-header>
 *     <sb-dialog-footer><button sbButton sbDialogClose variant="outline">Cancel</button></sb-dialog-footer>
 *   </dialog>
 * </sb-dialog>
 * Bootstrap's Modal plugin opens and closes it; these only link the parts by id.
 * Open from code with bootstrap.Modal.getOrCreateInstance("#" + id).show(). An id set on <sb-dialog>
 * lands on the .modal only, not on the host.
 */
@Component({
  selector: "sb-dialog",
  host: { "data-slot": "dialog", style: "display: contents", "[attr.id]": "null" },
  template: "<ng-content />",
})
export class SbDialog {
  readonly id = input(`sb-dialog-${nextId++}`);
}

@Directive({
  selector: "[sbDialogTrigger]",
  host: {
    "data-slot": "dialog-trigger",
    "data-bs-toggle": "modal",
    "aria-haspopup": "dialog",
    "[attr.data-bs-target]": "dialog ? '#' + dialog.id() : null",
    "[attr.aria-controls]": "dialog?.id()",
    "[attr.type]": "buttonType()",
  },
})
export class SbDialogTrigger {
  readonly type = input<string>();
  protected readonly buttonType = defaultButtonType(this.type);
  protected readonly dialog = inject(SbDialog, { optional: true });
}

@Directive({
  selector: "[sbDialogClose]",
  host: { "data-slot": "dialog-close", "data-bs-dismiss": "modal", "[attr.type]": "buttonType()" },
})
export class SbDialogClose {
  readonly type = input<string>();
  protected readonly buttonType = defaultButtonType(this.type);
}

/**
 * Moves a .modal or .offcanvas into <body> until the calling directive is destroyed: inside a
 * transformed or positioned parent it would end up under its backdrop. Drawer and Sheet use it too.
 */
export function moveToBody(getElement: () => HTMLElement) {
  const destroyRef = inject(DestroyRef);
  afterNextRender(() => {
    const element = getElement();
    element.tabIndex = -1;
    document.body.append(element);
    const disconnect = connectDialog(element);
    destroyRef.onDestroy(() => {
      element.remove();
      disconnect();
    });
  });
}

/**
 * Host directive of a dialog's box, the .modal-content: wraps it in a .modal. id, role, aria-* and
 * data-bs-* go to the .modal; a class or a width stays on the box.
 */
@Directive({ host: { hidden: "" } })
export class SbModal {
  constructor() {
    const box = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    moveToBody(() => {
      const modal = document.createElement("div");
      modal.className = "modal fade";
      for (const { name, value } of [...box.attributes]) {
        if (!/^(id$|role$|aria-|data-bs-)/.test(name)) continue;
        modal.setAttribute(name, value);
        box.removeAttribute(name);
      }
      const dialog = document.createElement("div");
      dialog.className = "modal-dialog modal-dialog-centered modal-dialog-auto";
      modal.append(dialog);
      dialog.append(box);
      box.role = "presentation"; // the box is a <dialog> too, and the .modal already has the role
      box.hidden = false;
      return modal;
    });
  }
}

@Component({
  selector: "dialog[sbDialogContent]",
  hostDirectives: [SbModal],
  host: {
    class: "modal-content",
    "data-slot": "dialog-content",
    "[attr.id]": "dialog?.id()",
    "[attr.aria-labelledby]": "dialog ? dialog.id() + '-title' : null",
    "[attr.aria-describedby]": "dialog ? dialog.id() + '-description' : null",
  },
  template: `<ng-content />
    @if (showCloseButton()) {
      <button type="button" data-slot="dialog-close" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
    }`,
})
export class SbDialogContent {
  protected readonly dialog = inject(SbDialog, { optional: true });
  readonly showCloseButton = input(true, { transform: booleanAttribute });
}

@Component({
  selector: "sb-dialog-header",
  host: { class: "modal-header", "data-slot": "dialog-header" },
  template: "<ng-content />",
})
export class SbDialogHeader {}

@Component({
  selector: "sb-dialog-footer",
  host: { class: "modal-footer", "data-slot": "dialog-footer" },
  template: `<ng-content />
    @if (showCloseButton()) {
      <button type="button" data-slot="dialog-close" class="btn btn-outline-secondary" data-bs-dismiss="modal">Close</button>
    }`,
})
export class SbDialogFooter {
  readonly showCloseButton = input(false, { transform: booleanAttribute });
}

@Directive({
  selector: "[sbDialogTitle]",
  host: { class: "modal-title", "data-slot": "dialog-title", "[attr.id]": "dialog ? dialog.id() + '-title' : null" },
})
export class SbDialogTitle {
  protected readonly dialog = inject(SbDialog, { optional: true });
}

@Directive({
  selector: "[sbDialogDescription]",
  host: {
    class: "dialog-description",
    "data-slot": "dialog-description",
    "[attr.id]": "dialog ? dialog.id() + '-description' : null",
  },
})
export class SbDialogDescription {
  protected readonly dialog = inject(SbDialog, { optional: true });
}

export const SbDialogImports = [
  SbDialog,
  SbDialogTrigger,
  SbDialogClose,
  SbDialogContent,
  SbDialogHeader,
  SbDialogFooter,
  SbDialogTitle,
  SbDialogDescription,
] as const;
