import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideSmilePlus } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";

const picker = [
  { id: "thumb", label: "Thumbs up", glyph: "👍" },
  { id: "heart", label: "Heart", glyph: "❤️" },
  { id: "eyes", label: "Eyes", glyph: "👀" },
  { id: "party", label: "Party", glyph: "🎉" },
  { id: "check", label: "Check", glyph: "✅" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-reactions-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSmilePlus, SbAvatarImports, SbButton, SbCardImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 32rem">
      <sb-card>
        <sb-card-header>
          <div class="d-flex align-items-center gap-3 mb-2">
            <sb-avatar><sb-avatar-fallback>SR</sb-avatar-fallback></sb-avatar>
            <div>
              <sb-card-title class="h6 mb-0">Samir Rahman</sb-card-title>
              <sb-card-description class="mb-0">Posted a status update</sb-card-description>
            </div>
          </div>
        </sb-card-header>
        <sb-card-content class="d-flex flex-column gap-3">
          <p class="mb-0" style="line-height: 1.55">
            Staging is green on the EU cluster. Smoke tests passed for the region selector.
          </p>

          <div class="d-flex flex-wrap align-items-center gap-2 position-relative">
            @for (r of reactions(); track r.id) {
              <button
                sbButton
                type="button"
                size="sm"
                [variant]="mine()[r.id] ? 'default' : 'outline'"
                [attr.aria-pressed]="!!mine()[r.id]"
                (click)="toggle(r.id)"
              >
                <span aria-hidden="true">{{ r.item.glyph }}</span>
                <span>{{ r.n }}</span>
                <span class="visually-hidden">{{ r.item.label }}</span>
              </button>
            }
            <button
              sbButton
              type="button"
              size="sm"
              variant="ghost"
              [attr.aria-expanded]="open()"
              aria-label="Add reaction"
              (click)="open.set(!open())"
            >
              <svg lucideSmilePlus [size]="16" aria-hidden="true"></svg>
            </button>
            @if (open()) {
              <div
                role="listbox"
                aria-label="Reaction picker"
                class="position-absolute border bg-body p-2 d-flex gap-1 shadow-sm"
                style="bottom: calc(100% + 0.5rem); inset-inline-start: 0; border-radius: var(--radius); z-index: 2"
              >
                @for (p of picker; track p.id) {
                  <button sbButton type="button" size="icon-sm" variant="ghost" [attr.aria-label]="p.label" (click)="toggle(p.id)">
                    <span aria-hidden="true">{{ p.glyph }}</span>
                  </button>
                }
              </div>
            }
          </div>
        </sb-card-content>
      </sb-card>
    </main>
  `,
})
export class ReactionsPage {
  protected readonly picker = picker;
  protected readonly counts = signal<Record<string, number>>({ thumb: 4, heart: 2, eyes: 1 });
  protected readonly mine = signal<Record<string, boolean>>({ thumb: true });
  protected readonly open = signal(false);

  // Reactions with a count, in the order they were first added.
  protected readonly reactions = computed(() =>
    Object.entries(this.counts())
      .filter(([, n]) => n > 0)
      .flatMap(([id, n]) => {
        const item = picker.find((p) => p.id === id);
        return item ? [{ id, n, item }] : [];
      }),
  );

  protected toggle(id: string) {
    const next = !this.mine()[id];
    this.counts.update((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + (next ? 1 : -1)) }));
    this.mine.update((prev) => ({ ...prev, [id]: next }));
    this.open.set(false);
  }
}
