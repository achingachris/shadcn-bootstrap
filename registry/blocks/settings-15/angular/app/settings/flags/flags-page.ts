import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbSlider } from "@/components/ui/slider";
import { SbSwitch } from "@/components/ui/switch";
import { SbTableImports } from "@/components/ui/table";

type Flag = {
  id: string;
  key: string;
  description: string;
  env: "Production" | "Staging" | "Development";
  enabled: boolean;
  rollout: number;
};

const seed: Flag[] = [
  {
    id: "1",
    key: "checkout.express",
    description: "One-click checkout on invoices",
    env: "Production",
    enabled: true,
    rollout: 25,
  },
  {
    id: "2",
    key: "editor.ai_suggest",
    description: "Inline AI rewrite suggestions",
    env: "Staging",
    enabled: true,
    rollout: 100,
  },
  {
    id: "3",
    key: "nav.command_palette",
    description: "Global command palette",
    env: "Production",
    enabled: true,
    rollout: 100,
  },
  {
    id: "4",
    key: "billing.usage_alerts",
    description: "Email when usage crosses 80%",
    env: "Development",
    enabled: false,
    rollout: 0,
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-flags-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbButton, SbFieldImports, SbSlider, SbSwitch, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 56rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Feature flags</h1>
        <p class="fg-3 mb-0">Toggle flags per environment and set a gradual rollout.</p>
      </header>

      <div class="border" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead>Flag</th>
              <th sbTableHead>Environment</th>
              <th sbTableHead>Rollout</th>
              <th sbTableHead class="text-end">Enabled</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (flag of flags(); track flag.id) {
              <tr
                sbTableRow
                [class.table-active]="flag.id === selectedId()"
                style="cursor: pointer"
                (click)="selectedId.set(flag.id)"
              >
                <td sbTableCell>
                  <p class="font-monospace small fw-medium mb-0">{{ flag.key }}</p>
                  <p class="fg-3 small mb-0">{{ flag.description }}</p>
                </td>
                <td sbTableCell>
                  <span sbBadge variant="outline">{{ flag.env }}</span>
                </td>
                <td sbTableCell class="font-monospace small">{{ flag.rollout }}%</td>
                <td sbTableCell class="text-end" (click)="$event.stopPropagation()">
                  <sb-switch
                    [checked]="flag.enabled"
                    [aria-label]="'Enable ' + flag.key"
                    (checkedChange)="setEnabled(flag.id, $event)"
                  />
                </td>
              </tr>
            }
          </tbody>
        </sb-table>
      </div>

      <section class="border p-4 d-flex flex-column gap-4" style="border-radius: var(--radius)">
        <div>
          <h2 class="h5 mb-1 font-monospace">{{ selected().key }}</h2>
          <p class="fg-3 small mb-0">{{ selected().description }}</p>
        </div>
        <sb-field>
          <div class="d-flex align-items-center justify-content-between gap-3 mb-2">
            <label sbFieldLabel for="rollout">Rollout percentage</label>
            <span class="font-monospace small">{{ selected().rollout }}%</span>
          </div>
          <sb-slider
            inputId="rollout"
            [min]="0"
            [max]="100"
            [step]="5"
            [value]="selected().rollout"
            [disabled]="!selected().enabled"
            aria-label="Rollout percentage"
            (valueChange)="updateSelected({ rollout: $event ?? 0 })"
          />
          <sb-field-description>Traffic percentage that receives this flag when it is enabled.</sb-field-description>
        </sb-field>
        <div>
          <button sbButton type="button" size="sm">Save flag</button>
        </div>
      </section>
    </main>
  `,
})
export class FlagsPage {
  protected readonly flags = signal(seed);
  protected readonly selectedId = signal(seed[0]!.id);
  protected readonly selected = computed(() => this.flags().find((flag) => flag.id === this.selectedId()) ?? this.flags()[0]!);

  protected updateSelected(patch: Partial<Flag>) {
    const id = this.selected().id;
    this.flags.update((prev) => prev.map((flag) => (flag.id === id ? { ...flag, ...patch } : flag)));
  }

  protected setEnabled(id: string, next: boolean) {
    this.flags.update((prev) => prev.map((item) => (item.id === id ? { ...item, enabled: next } : item)));
  }
}
