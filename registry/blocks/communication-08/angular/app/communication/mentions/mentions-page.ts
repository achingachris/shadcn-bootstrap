import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbTextarea } from "@/components/ui/textarea";

const people = [
  { id: "p1", name: "Elena Voss", handle: "elena", initials: "EV", role: "Design" },
  { id: "p2", name: "Mei Lin", handle: "mei", initials: "ML", role: "Product" },
  { id: "p3", name: "Samir Rahman", handle: "samir", initials: "SR", role: "Engineering" },
  { id: "p4", name: "Jon Park", handle: "jon", initials: "JP", role: "Docs" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-mentions-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAvatarImports, SbButton, SbFieldImports, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 36rem">
      <header class="mb-4">
        <p class="fg-3 small mb-1">Composer</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Mention people</h1>
      </header>

      <form class="d-flex flex-column gap-3 position-relative" (submit)="$event.preventDefault()">
        <sb-field>
          <label sbFieldLabel for="mention-note">Note</label>
          <textarea
            sbTextarea
            id="mention-note"
            rows="4"
            [value]="value()"
            (input)="value.set(valueOf($event))"
            aria-autocomplete="list"
            [attr.aria-controls]="suggestions().length ? 'mention-list' : null"
            [attr.aria-expanded]="suggestions().length > 0"
            (keydown)="onKeydown($event)"
          ></textarea>
        </sb-field>

        @if (suggestions().length > 0) {
          <ul
            id="mention-list"
            role="listbox"
            aria-label="People"
            class="list-unstyled mb-0 border bg-body shadow-sm p-1 position-absolute w-100"
            style="top: 100%; z-index: 2; border-radius: var(--radius)"
          >
            @for (p of suggestions(); track p.id; let i = $index) {
              <li role="option" [attr.aria-selected]="i === activeIndex()">
                <button
                  type="button"
                  class="w-100 border-0 text-start d-flex align-items-center gap-3 px-2 py-2"
                  style="color: var(--foreground); border-radius: calc(var(--radius) - 2px); cursor: pointer"
                  [style.background]="i === activeIndex() ? 'var(--muted)' : 'transparent'"
                  (mouseenter)="activeIndex.set(i)"
                  (click)="insertMention(p.handle)"
                >
                  <sb-avatar><sb-avatar-fallback>{{ p.initials }}</sb-avatar-fallback></sb-avatar>
                  <span class="min-w-0">
                    <span class="d-block fw-medium small">{{ p.name }}</span>
                    <span class="fg-3" style="font-size: 0.75rem">&#64;{{ p.handle }} · {{ p.role }}</span>
                  </span>
                </button>
              </li>
            }
          </ul>
        }

        <button sbButton type="submit" class="align-self-start">Share note</button>
      </form>
    </main>
  `,
})
export class MentionsPage {
  protected readonly value = signal("Can @");
  protected readonly activeIndex = signal(0);

  protected readonly mentionQuery = computed(() => {
    const match = this.value().match(/@([\w.-]*)$/);
    return match ? match[1].toLowerCase() : null;
  });

  protected readonly suggestions = computed(() => {
    const query = this.mentionQuery();
    if (query === null) return [];
    return people.filter((p) => p.handle.includes(query) || p.name.toLowerCase().includes(query));
  });

  protected insertMention(handle: string) {
    this.value.update((prev) => prev.replace(/@([\w.-]*)$/, `@${handle} `));
    this.activeIndex.set(0);
  }

  protected onKeydown(event: KeyboardEvent) {
    const count = this.suggestions().length;
    if (!count) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      this.activeIndex.update((i) => (i + 1) % count);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      this.activeIndex.update((i) => (i - 1 + count) % count);
    } else if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      this.insertMention(this.suggestions()[this.activeIndex()].handle);
    } else if (event.key === "Escape") {
      this.value.update((prev) => prev.replace(/@([\w.-]*)$/, "@"));
    }
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLTextAreaElement).value;
  }
}
