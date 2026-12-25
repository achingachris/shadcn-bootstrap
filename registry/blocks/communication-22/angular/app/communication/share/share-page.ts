import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from "@angular/core";
import { LucideCheck, LucideCopy, LucideLinkHorizontal } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

const people = [
  { id: "1", name: "Mei Lin", initials: "ML" },
  { id: "2", name: "Samir Rahman", initials: "SR" },
  { id: "3", name: "Jon Park", initials: "JP" },
  { id: "4", name: "Amina Kariuki", initials: "AK" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// lucideLinkHorizontal is lucide-react's Link2 (renamed in Lucide; @lucide/angular has only the new name).
@Component({
  selector: "app-share-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideCopy, LucideLinkHorizontal, SbAvatarImports, SbButton, SbCheckbox, SbDialogImports, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 d-flex justify-content-center">
      <sb-dialog>
        <button sbButton sbDialogTrigger type="button">Share project</button>
        <dialog sbDialogContent #content style="width: min(100%, 28rem)">
          <sb-dialog-header>
            <h2 sbDialogTitle>Share and invite</h2>
            <p sbDialogDescription>Copy a link or pick people to invite.</p>
          </sb-dialog-header>

          <div class="d-flex flex-column gap-4">
            <sb-field>
              <label sbFieldLabel for="share-link">Invite link</label>
              <div class="d-flex gap-2">
                <div class="position-relative flex-grow-1">
                  <svg lucideLinkHorizontal [size]="14" class="position-absolute top-50 translate-middle-y ms-3 fg-3" aria-hidden="true"></svg>
                  <input sbInput id="share-link" readonly [value]="link" style="padding-inline-start: 2.25rem" />
                </div>
                <button sbButton type="button" variant="outline" (click)="copy()">
                  @if (copied()) {
                    <svg lucideCheck [size]="14" aria-hidden="true"></svg>
                  } @else {
                    <svg lucideCopy [size]="14" aria-hidden="true"></svg>
                  }
                  {{ copied() ? "Copied" : "Copy" }}
                </button>
              </div>
            </sb-field>

            <sb-field>
              <label sbFieldLabel for="people-filter">People</label>
              <input
                sbInput
                id="people-filter"
                placeholder="Filter by name"
                class="mb-2"
                [value]="query()"
                (input)="query.set(valueOf($event))"
              />
              <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius); max-height: 12rem; overflow: auto">
                @for (p of filtered(); track p.id) {
                  <li class="border-bottom px-3 py-2">
                    <label class="d-flex align-items-center gap-3 mb-0" style="cursor: pointer">
                      <input
                        type="checkbox"
                        sbCheckbox
                        [checked]="selected().includes(p.id)"
                        [attr.aria-label]="'Invite ' + p.name"
                        (change)="toggle(p.id, $event)"
                      />
                      <sb-avatar><sb-avatar-fallback>{{ p.initials }}</sb-avatar-fallback></sb-avatar>
                      <span>{{ p.name }}</span>
                    </label>
                  </li>
                }
              </ul>
            </sb-field>
          </div>

          <sb-dialog-footer>
            <button sbButton sbDialogClose type="button" variant="outline">Cancel</button>
            <button sbButton type="button" [disabled]="selected().length === 0">Invite {{ selected().length }}</button>
          </sb-dialog-footer>
        </dialog>
      </sb-dialog>
    </main>
  `,
})
export class SharePage {
  protected readonly link = "https://app.example.com/invite/northwind-q3";
  protected readonly selected = signal<string[]>(["1"]);
  protected readonly copied = signal(false);
  protected readonly query = signal("");
  protected readonly filtered = computed(() => {
    const q = this.query().toLowerCase();
    return people.filter((p) => !q || p.name.toLowerCase().includes(q));
  });
  private readonly content = viewChild.required("content", { read: ElementRef });

  constructor() {
    let canceled = false;
    inject(DestroyRef).onDestroy(() => {
      canceled = true;
    });

    // Bootstrap's Dialog plugin opens and closes the dialog, so there is no `open` input: open it
    // once rendered, so the block shows the dialog as React's does.
    afterNextRender(() => {
      import("bootstrap").then(({ Dialog: BootstrapDialog }) => {
        const el = this.content().nativeElement as HTMLDialogElement;
        if (!canceled && !el.open) {
          void BootstrapDialog.getOrCreateInstance(el).show();
        }
      });
    });
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }

  protected toggle(id: string, event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.selected.update((prev) => (checked ? [...prev, id] : prev.filter((x) => x !== id)));
  }

  protected async copy() {
    try {
      await navigator.clipboard.writeText(this.link);
    } catch {
      // demo fallback
    }
    this.copied.set(true);
    window.setTimeout(() => this.copied.set(false), 1500);
  }
}
