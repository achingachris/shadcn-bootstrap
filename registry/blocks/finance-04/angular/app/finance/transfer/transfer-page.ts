import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideDelete, LucideUserRound } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbTabsImports } from "@/components/ui/tabs";

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "back"] as const;

type Key = (typeof keys)[number];

const recipients = [
  { id: "ada", name: "Ada Okonkwo", handle: "@ada" },
  { id: "noah", name: "Noah Kim", handle: "@noah" },
  { id: "priya", name: "Priya Nair", handle: "@priya" },
];

function formatAmount(raw: string) {
  if (!raw || raw === ".") return "0.00";
  const num = Number(raw);
  if (Number.isNaN(num)) return "0.00";
  return num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-transfer-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDelete, LucideUserRound, SbAvatarImports, SbButton, SbFieldImports, SbInput, SbTabsImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 24rem">
      <header class="text-center">
        <p class="fg-3 small mb-1">Transfer</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.04em">Move money</h1>
      </header>

      <sb-tabs [(value)]="mode">
        <sb-tabs-list class="w-100" variant="line">
          <button sbTabsTrigger value="send" class="flex-grow-1">Send</button>
          <button sbTabsTrigger value="receive" class="flex-grow-1">Receive</button>
        </sb-tabs-list>

        <sb-tabs-content value="send" class="pt-4">
          <p class="visually-hidden">Send money to a contact</p>
        </sb-tabs-content>
        <sb-tabs-content value="receive" class="pt-4">
          <p class="visually-hidden">Request money from a contact</p>
        </sb-tabs-content>
      </sb-tabs>

      <div class="text-center py-2">
        <p id="amount-label" class="fg-3 small mb-1">Amount (USD)</p>
        <p
          class="mb-0 fw-semibold"
          aria-labelledby="amount-label"
          style="
            font-size: clamp(2.5rem, 8vw, 3.25rem);
            letter-spacing: -0.05em;
            font-variant-numeric: tabular-nums;
            line-height: 1;
          "
        >
          \${{ formatted() }}
        </p>
      </div>

      <div class="d-flex flex-column gap-2" role="listbox" aria-label="Recipient">
        @for (person of recipients; track person.id) {
          <button
            type="button"
            role="option"
            [attr.aria-selected]="person.id === recipient()"
            class="btn btn-outline d-flex align-items-center gap-3 text-start w-100"
            [style.border-color]="person.id === recipient() ? 'var(--foreground)' : null"
            [style.background]="person.id === recipient() ? 'color-mix(in oklch, var(--foreground) 4%, transparent)' : null"
            (click)="recipient.set(person.id)"
          >
            <sb-avatar size="sm">
              <sb-avatar-fallback>{{ person.name.slice(0, 1) }}</sb-avatar-fallback>
            </sb-avatar>
            <span class="flex-grow-1 min-w-0">
              <span class="fw-medium d-block text-truncate">{{ person.name }}</span>
              <span class="fg-3 small">{{ person.handle }}</span>
            </span>
            @if (person.id === recipient()) {
              <svg lucideUserRound [size]="14" aria-hidden="true"></svg>
            }
          </button>
        }
      </div>

      <sb-field>
        <label sbFieldLabel for="transfer-note">Note</label>
        <input
          sbInput
          id="transfer-note"
          placeholder="Optional message"
          [value]="note()"
          (input)="note.set(valueOf($event))"
        />
      </sb-field>

      <div class="d-grid grid-cols-3 gap-2" role="group" aria-label="Amount keypad">
        @for (key of keys; track key) {
          <button
            sbButton
            type="button"
            variant="outline"
            class="justify-content-center"
            style="min-height: 3rem"
            [attr.aria-label]="key === 'back' ? 'Delete' : key === '.' ? 'Decimal' : key"
            (click)="press(key)"
          >
            @if (key === "back") {
              <svg lucideDelete [size]="16" aria-hidden="true"></svg>
            } @else {
              {{ key }}
            }
          </button>
        }
      </div>

      <button sbButton type="button" size="lg" class="w-100" [disabled]="!canSubmit()">
        @if (mode() === "receive") {
          Request \${{ formatted() }} from {{ selected().name }}
        } @else {
          Send \${{ formatted() }} to {{ selected().name }}
        }
      </button>
    </main>
  `,
})
export class TransferPage {
  protected readonly keys = keys;
  protected readonly recipients = recipients;

  protected readonly mode = signal<string | undefined>("send");
  protected readonly amount = signal("0");
  protected readonly recipient = signal(recipients[0].id);
  protected readonly note = signal("");

  protected readonly formatted = computed(() => formatAmount(this.amount()));
  protected readonly selected = computed(() => recipients.find((r) => r.id === this.recipient()) ?? recipients[0]);
  protected readonly canSubmit = computed(() => Number(this.amount()) > 0);

  protected press(key: Key) {
    this.amount.update((prev) => {
      if (key === "back") {
        if (prev.length <= 1) return "0";
        return prev.slice(0, -1);
      }
      if (key === ".") {
        if (prev.includes(".")) return prev;
        return `${prev}.`;
      }
      // Digits only past this point ("." and "back" already returned).
      if (prev === "0") return key;
      const [whole, frac] = prev.split(".");
      if (frac !== undefined && frac.length >= 2) return prev;
      if (whole.length >= 6 && frac === undefined) return prev;
      return `${prev}${key}`;
    });
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
