import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCopy, LucideKeyRound } from "@lucide/angular";
import { SbAlertImports } from "@/components/ui/alert";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbTableImports } from "@/components/ui/table";

type ApiKey = { id: string; name: string; prefix: string; created: string; lastUsed: string };

const seed: ApiKey[] = [
  { id: "1", name: "Production", prefix: "sb_live_8f3a", created: "Jan 12, 2026", lastUsed: "2 hours ago" },
  { id: "2", name: "CI pipeline", prefix: "sb_live_2c91", created: "Feb 3, 2026", lastUsed: "Yesterday" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-api-keys-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideCopy,
    LucideKeyRound,
    SbAlertImports,
    SbBadge,
    SbButton,
    SbDialogImports,
    SbFieldImports,
    SbInput,
    SbTableImports,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 48rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p class="fg-3 small mb-1">Settings</p>
          <h1 class="h2 mb-1" style="letter-spacing: -0.04em">API keys</h1>
          <p class="fg-3 mb-0">Create keys for integrations. Secrets are shown once.</p>
        </div>
        <sb-dialog>
          <button sbButton sbDialogTrigger type="button">
            <svg lucideKeyRound [size]="14" aria-hidden="true"></svg>
            Create key
          </button>
          <dialog sbDialogContent>
            <sb-dialog-header>
              <h2 sbDialogTitle>Create API key</h2>
              <p sbDialogDescription>Give the key a name so you can revoke it later.</p>
            </sb-dialog-header>
            <sb-field>
              <label sbFieldLabel for="key-name">Name</label>
              <input
                sbInput
                id="key-name"
                [value]="name()"
                (input)="name.set(valueOf($event))"
                placeholder="Staging webhook"
              />
            </sb-field>
            <sb-dialog-footer>
              <button sbButton sbDialogClose type="button" variant="outline">Cancel</button>
              <button sbButton sbDialogClose type="button" (click)="createKey()">Generate</button>
            </sb-dialog-footer>
          </dialog>
        </sb-dialog>
      </header>

      @if (revealed(); as secret) {
        <sb-alert>
          <sb-alert-title>Copy this key now</sb-alert-title>
          <sb-alert-description>
            You will not be able to see it again. Store it in your secrets manager.
          </sb-alert-description>
          <div class="d-flex flex-wrap align-items-center gap-2 mt-3">
            <code class="small border px-3 py-2 font-monospace" style="border-radius: var(--radius)">{{ secret }}</code>
            <button sbButton type="button" size="sm" variant="outline" (click)="copy(secret)">
              <svg lucideCopy [size]="14" aria-hidden="true"></svg>
              {{ copied() ? "Copied" : "Copy" }}
            </button>
            <button sbButton type="button" size="sm" variant="ghost" (click)="revealed.set(null)">Dismiss</button>
          </div>
        </sb-alert>
      }

      <div class="border" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead>Name</th>
              <th sbTableHead>Key</th>
              <th sbTableHead>Created</th>
              <th sbTableHead>Last used</th>
              <th sbTableHead class="text-end">{{ " " }}</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (key of keys(); track key.id) {
              <tr sbTableRow>
                <td sbTableCell class="small fw-medium">{{ key.name }}</td>
                <td sbTableCell>
                  <span sbBadge variant="outline" class="font-monospace">{{ key.prefix }}…</span>
                </td>
                <td sbTableCell class="small fg-3">{{ key.created }}</td>
                <td sbTableCell class="small fg-3">{{ key.lastUsed }}</td>
                <td sbTableCell class="text-end">
                  <button sbButton type="button" size="sm" variant="ghost" (click)="revoke(key.id)">Revoke</button>
                </td>
              </tr>
            }
          </tbody>
        </sb-table>
      </div>
    </main>
  `,
})
export class ApiKeysPage {
  protected readonly keys = signal(seed);
  protected readonly name = signal("");
  protected readonly revealed = signal<string | null>(null);
  protected readonly copied = signal(false);

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }

  protected createKey() {
    const label = this.name().trim() || "Untitled key";
    const secret = `sb_live_${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 18)}`;
    this.keys.update((prev) => [
      {
        id: String(Date.now()),
        name: label,
        prefix: secret.slice(0, 14),
        created: "Just now",
        lastUsed: "Never",
      },
      ...prev,
    ]);
    this.revealed.set(secret);
    this.name.set("");
    this.copied.set(false);
  }

  protected copy(secret: string) {
    void navigator.clipboard?.writeText(secret);
    this.copied.set(true);
  }

  protected revoke(id: string) {
    this.keys.update((prev) => prev.filter((item) => item.id !== id));
  }
}
