import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideBot, LucideCheck, LucideGauge, LucideSearch, LucideSparkles } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbChipImports } from "@/components/ui/chip";
import { SbGridImports } from "@/components/ui/grid";
import { SbSeparator } from "@/components/ui/separator";

type Model = {
  id: string;
  name: string;
  kind: "Model" | "Agent";
  blurb: string;
  capabilities: string[];
  latency: string;
  context: string;
};

const models: Model[] = [
  {
    id: "flash",
    name: "Flash 4",
    kind: "Model",
    blurb: "Fast drafts and short answers inside the editor.",
    capabilities: ["Chat", "Rewrite", "Summarize"],
    latency: "~1.2s",
    context: "128k",
  },
  {
    id: "scholar",
    name: "Scholar",
    kind: "Agent",
    blurb: "Multi-step research with citations and tool traces.",
    capabilities: ["Web search", "Citations", "Long context"],
    latency: "~8s",
    context: "200k",
  },
  {
    id: "coder",
    name: "Coder",
    kind: "Agent",
    blurb: "Reads the workspace, proposes patches, runs light checks.",
    capabilities: ["Code edit", "Diff preview", "Tests"],
    latency: "~5s",
    context: "256k",
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-models-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideBot,
    LucideCheck,
    LucideGauge,
    LucideSearch,
    LucideSparkles,
    SbBadge,
    SbButton,
    SbCardImports,
    SbChipImports,
    SbGridImports,
    SbSeparator,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 64rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
        <div>
          <p class="small fg-3 mb-1">Routing</p>
          <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Model and agent</h1>
          <p class="fg-3 mb-0">Pick a profile by capability, not by marketing name.</p>
        </div>
        <span sbBadge variant="outline">{{ active().kind }}</span>
      </header>

      <div sbRow class="g-3 mb-5">
        @for (model of models; track model.id) {
          @let on = model.id === selected();
          <div sbCol [md]="4">
            <button
              type="button"
              class="w-100 text-start border bg-body p-0 h-100"
              style="border-radius: var(--radius)"
              [style.border-color]="on ? 'var(--foreground)' : null"
              [style.outline]="on ? '1px solid var(--foreground)' : null"
              [attr.aria-pressed]="on"
              (click)="selected.set(model.id)"
            >
              <sb-card class="border-0 h-100">
                <sb-card-header>
                  <div class="d-flex align-items-center justify-content-between gap-2">
                    <sb-card-title class="d-flex align-items-center gap-2 mb-0">
                      @if (model.kind === "Agent") {
                        <svg lucideBot [size]="16" aria-hidden="true"></svg>
                      } @else {
                        <svg lucideSparkles [size]="16" aria-hidden="true"></svg>
                      }
                      {{ model.name }}
                    </sb-card-title>
                    @if (on) {
                      <svg lucideCheck [size]="16" aria-hidden="true"></svg>
                    }
                  </div>
                  <sb-card-description>{{ model.blurb }}</sb-card-description>
                </sb-card-header>
                <sb-card-content class="d-flex flex-wrap gap-2">
                  @for (cap of model.capabilities; track cap) {
                    <span sbChip variant="outline">{{ cap }}</span>
                  }
                </sb-card-content>
              </sb-card>
            </button>
          </div>
        }
      </div>

      <section class="border p-4" style="border-radius: var(--radius)">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
          <div>
            <h2 class="h5 mb-1">{{ active().name }}</h2>
            <p class="fg-3 small mb-0">Default for new chats in this workspace</p>
          </div>
          <button sbButton type="button" size="sm">Use {{ active().name }}</button>
        </div>
        <sb-separator class="mb-3" />
        <div class="d-flex flex-wrap gap-4">
          <div class="d-flex align-items-center gap-2">
            <svg lucideGauge [size]="16" aria-hidden="true" class="fg-3"></svg>
            <div>
              <p class="small fg-3 mb-0">Latency</p>
              <p class="mb-0 fw-medium" style="font-variant-numeric: tabular-nums">{{ active().latency }}</p>
            </div>
          </div>
          <div class="d-flex align-items-center gap-2">
            <svg lucideSearch [size]="16" aria-hidden="true" class="fg-3"></svg>
            <div>
              <p class="small fg-3 mb-0">Context window</p>
              <p class="mb-0 fw-medium" style="font-variant-numeric: tabular-nums">{{ active().context }} tokens</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  `,
})
export class ModelsPage {
  protected readonly models = models;
  protected readonly selected = signal("flash");
  protected readonly active = computed(() => models.find((model) => model.id === this.selected()) ?? models[0]);
}
