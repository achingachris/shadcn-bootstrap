import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck, LucideChevronDown, LucideChevronRight, LucidePencil, LucideX } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";
import { SbTableImports } from "@/components/ui/table";

interface FlagRow {
  key: string;
  rollout: number;
  owner: string;
  updated: string;
  notes: string;
}

const seed: FlagRow[] = [
  { key: "checkout.express_ach", rollout: 100, owner: "Billing", updated: "2h ago", notes: "Enabled for all US accounts after latency check." },
  { key: "editor.realtime_cursors", rollout: 45, owner: "Workspace", updated: "Yesterday", notes: "Gradual ramp across Team and Enterprise tiers." },
  { key: "webhooks.batch_v2", rollout: 15, owner: "Platform", updated: "3d ago", notes: "Canary testing in eu-west before global rollout." },
  { key: "search.semantic_rank", rollout: 0, owner: "Core", updated: "1w ago", notes: "Holding for index rebuild on Sunday." },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-inline-table-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideChevronDown, LucideChevronRight, LucidePencil, LucideX, SbBadge, SbButton, SbInput, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 68rem">
      <header>
        <p class="fg-3 small mb-1">Feature flags</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Expandable rows and inline edit</h1>
      </header>

      <div class="border" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead style="width: 2.5rem"></th>
              <th sbTableHead>Flag key</th>
              <th sbTableHead>Owner</th>
              <th sbTableHead class="text-end">Rollout</th>
              <th sbTableHead>Updated</th>
              <th sbTableHead class="text-end">Actions</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (row of rows(); track row.key) {
              @let isOpen = expanded() === row.key;
              @let isEditing = editingKey() === row.key;
              <tr sbTableRow>
                <td sbTableCell>
                  <button
                    sbButton
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    [attr.aria-expanded]="isOpen"
                    [attr.aria-label]="'Expand ' + row.key"
                    (click)="expanded.set(isOpen ? null : row.key)"
                  >
                    @if (isOpen) {
                      <svg lucideChevronDown [size]="14" aria-hidden="true"></svg>
                    } @else {
                      <svg lucideChevronRight [size]="14" aria-hidden="true"></svg>
                    }
                  </button>
                </td>
                <td sbTableCell class="font-monospace small fw-medium">{{ row.key }}</td>
                <td sbTableCell>
                  @if (isEditing) {
                    <input
                      #draftOwnerField
                      sbInput
                      [value]="draftOwner()"
                      (input)="draftOwner.set(draftOwnerField.value)"
                      aria-label="Owner"
                      style="max-width: 9rem"
                    />
                  } @else {
                    <span sbBadge variant="outline">{{ row.owner }}</span>
                  }
                </td>
                <td sbTableCell class="text-end font-monospace">
                  @if (isEditing) {
                    <input
                      #draftRolloutField
                      sbInput
                      type="number"
                      min="0"
                      max="100"
                      [value]="draftRollout()"
                      (input)="draftRollout.set(draftRolloutField.value)"
                      aria-label="Rollout percentage"
                      class="ms-auto"
                      style="max-width: 5.5rem"
                    />
                  } @else {
                    {{ row.rollout }}%
                  }
                </td>
                <td sbTableCell class="fg-3 small">{{ row.updated }}</td>
                <td sbTableCell class="text-end">
                  @if (isEditing) {
                    <div class="d-inline-flex gap-1">
                      <button sbButton type="button" size="icon-sm" (click)="saveEdit(row.key)" aria-label="Save row">
                        <svg lucideCheck [size]="14" aria-hidden="true"></svg>
                      </button>
                      <button sbButton type="button" size="icon-sm" variant="outline" (click)="editingKey.set(null)" aria-label="Cancel edit">
                        <svg lucideX [size]="14" aria-hidden="true"></svg>
                      </button>
                    </div>
                  } @else {
                    <button sbButton type="button" size="sm" variant="ghost" (click)="startEdit(row)">
                      <svg lucidePencil [size]="13" aria-hidden="true"></svg>
                      Edit
                    </button>
                  }
                </td>
              </tr>
              @if (isOpen) {
                <tr sbTableRow class="bg-1">
                  <td sbTableCell colspan="6" class="small fg-3">
                    <strong class="fg-body">Release note:</strong> {{ row.notes }}
                  </td>
                </tr>
              }
            }
          </tbody>
        </sb-table>
      </div>
    </main>
  `,
})
export class InlineTablePage {
  protected readonly rows = signal<FlagRow[]>(seed);
  protected readonly expanded = signal<string | null>("checkout.express_ach");
  protected readonly editingKey = signal<string | null>(null);
  protected readonly draftRollout = signal("");
  protected readonly draftOwner = signal("");

  protected startEdit(row: FlagRow) {
    this.editingKey.set(row.key);
    this.draftRollout.set(String(row.rollout));
    this.draftOwner.set(row.owner);
  }

  protected saveEdit(key: string) {
    const pct = Math.min(100, Math.max(0, Number(this.draftRollout()) || 0));
    const owner = this.draftOwner();
    this.rows.update((prev) => prev.map((r) => (r.key === key ? { ...r, rollout: pct, owner: owner || r.owner, updated: "Just now" } : r)));
    this.editingKey.set(null);
  }
}
