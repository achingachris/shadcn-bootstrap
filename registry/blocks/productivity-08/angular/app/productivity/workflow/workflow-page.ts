import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucidePlus } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbSeparator } from "@/components/ui/separator";
import { SbSwitch } from "@/components/ui/switch";

interface NodeItem {
  id: string;
  label: string;
  kind: "Trigger" | "Action" | "Filter";
  x: number;
  y: number;
  enabled: boolean;
}

const seed: NodeItem[] = [
  { id: "n1", label: "Issue opened", kind: "Trigger", x: 8, y: 18, enabled: true },
  { id: "n2", label: "Label = blocks", kind: "Filter", x: 38, y: 18, enabled: true },
  { id: "n3", label: "Post to Slack", kind: "Action", x: 68, y: 18, enabled: true },
  { id: "n4", label: "Assign owner", kind: "Action", x: 38, y: 58, enabled: false },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-workflow-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, SbBadge, SbButton, SbFieldImports, SbRow, SbCol, SbInput, SbSeparator, SbSwitch],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 78rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Automations</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Workflow editor</h1>
        </div>
        <button sbButton type="button" size="sm" (click)="addNode()">
          <svg lucidePlus [size]="14" aria-hidden="true"></svg>
          Add node
        </button>
      </header>

      <div sbRow class="g-4">
        <div sbCol [lg]="8">
          <div class="border board">
            <svg class="edge" aria-hidden="true">
              <line x1="19%" y1="28%" x2="38%" y2="28%" stroke="var(--border)" stroke-width="2" />
              <line x1="49%" y1="28%" x2="68%" y2="28%" stroke="var(--border)" stroke-width="2" />
              <line x1="43.5%" y1="34%" x2="43.5%" y2="58%" stroke="var(--border)" stroke-width="2" stroke-dasharray="4 4" />
            </svg>
            @for (node of nodes(); track node.id) {
              <button
                type="button"
                class="node"
                [attr.data-selected]="node.id === selected().id"
                [style.left.%]="node.x"
                [style.top.%]="node.y"
                [style.opacity]="node.enabled ? 1 : 0.55"
                (click)="selectedId.set(node.id)"
              >
                <span sbBadge variant="outline" class="mb-2">{{ node.kind }}</span>
                <p class="small fw-medium mb-0">{{ node.label }}</p>
              </button>
            }
          </div>
        </div>

        <div sbCol [lg]="4">
          <aside class="border p-4 d-flex flex-column gap-4 h-100" style="border-radius: var(--radius)">
            <div>
              <h2 class="h6 mb-1">Inspector</h2>
              <p class="fg-3 small mb-0">Edit the selected node.</p>
            </div>
            <sb-field>
              <label sbFieldLabel for="node-label">Label</label>
              <input
                #labelField
                sbInput
                id="node-label"
                [value]="selected().label"
                (input)="updateSelected({ label: labelField.value })"
              />
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="node-kind">Kind</label>
              <select
                #kindField
                id="node-kind"
                class="form-control"
                [value]="selected().kind"
                (change)="setKind(kindField.value)"
              >
                <option>Trigger</option>
                <option>Filter</option>
                <option>Action</option>
              </select>
            </sb-field>
            <sb-separator />
            <label class="d-flex align-items-center justify-content-between gap-3" style="cursor: pointer">
              <span class="small">Enabled</span>
              <sb-switch [checked]="selected().enabled" (checkedChange)="updateSelected({ enabled: $event })" />
            </label>
          </aside>
        </div>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .board {
        position: relative;
        min-height: 26rem;
        background-color: var(--bg-1);
        border-radius: var(--radius);
        overflow: hidden;
      }

      .edge {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }

      .node {
        position: absolute;
        width: 11rem;
        padding: 0.75rem;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--background);
        cursor: pointer;
        text-align: start;
      }

      .node[data-selected="true"] {
        border-color: var(--foreground);
      }
    }
  `,
})
export class WorkflowPage {
  protected readonly nodes = signal<NodeItem[]>(seed);
  protected readonly selectedId = signal("n2");
  protected readonly selected = computed(() => this.nodes().find((node) => node.id === this.selectedId()) ?? this.nodes()[0]);

  // The select only offers the three kinds, so its value is always one of them.
  protected setKind(value: string) {
    this.updateSelected({ kind: value as NodeItem["kind"] });
  }

  protected updateSelected(patch: Partial<NodeItem>) {
    const id = this.selected().id;
    this.nodes.update((prev) => prev.map((node) => (node.id === id ? { ...node, ...patch } : node)));
  }

  protected addNode() {
    const id = `n${Date.now()}`;
    this.nodes.update((prev) => [...prev, { id, label: "New action", kind: "Action", x: 68, y: 58, enabled: true }]);
    this.selectedId.set(id);
  }
}
