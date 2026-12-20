import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideBell, LucidePlus, LucideSearch } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";

const sections = ["Overview", "Deployments", "Analytics", "Logs", "Settings"];

const deployments = [
  { id: "dpl_84a1", branch: "main", commit: "feat(billing): annual invoice export", state: "Ready", duration: "42s" },
  { id: "dpl_84a0", branch: "feat/guests", commit: "fix(auth): extend passkey timeout", state: "Building", duration: "19s" },
  { id: "dpl_849f", branch: "main", commit: "chore(docs): update API rate table", state: "Ready", duration: "38s" },
];

const stats = [
  { label: "Success rate", value: "99.4%", note: "Last 30 days" },
  { label: "Median build", value: "41s", note: "Down 6s this week" },
  { label: "Active previews", value: "08", note: "3 awaiting review" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-top-nav-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideBell, LucidePlus, LucideSearch, SbAvatarImports, SbBadge, SbButton, SbRow, SbCol, SbInput],
  host: { class: "d-contents" },
  template: `
    <div class="min-vh-100 d-flex flex-column bg-body">
      <header class="border-bottom px-4 md:px-7 py-3">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div class="d-flex align-items-center gap-3">
            <span class="fw-semibold">Acme</span>
            <span class="fg-3">/</span>
            <span class="small fw-medium">northwind-web</span>
            <span sbBadge variant="outline">Production</span>
          </div>
          <div class="d-flex align-items-center gap-2">
            <div class="d-none sm:d-flex align-items-center gap-2 border px-2" style="border-radius: var(--radius)">
              <svg lucideSearch [size]="14" class="fg-3" aria-hidden="true"></svg>
              <input
                sbInput
                aria-label="Search deployments"
                placeholder="Jump to..."
                class="border-0 shadow-none form-control-sm"
                style="width: 11rem"
              />
            </div>
            <button sbButton type="button" variant="ghost" size="icon" aria-label="Notifications">
              <svg lucideBell [size]="16" aria-hidden="true"></svg>
            </button>
            <sb-avatar size="sm">
              <sb-avatar-fallback>AO</sb-avatar-fallback>
            </sb-avatar>
          </div>
        </div>

        <nav aria-label="Project sections" class="d-flex flex-wrap gap-1 mt-3">
          @for (item of sections; track item) {
            <button
              type="button"
              [attr.aria-current]="section() === item ? 'page' : null"
              (click)="section.set(item)"
              class="btn btn-text btn-sm"
              style="border-radius: 0"
              [style.border-bottom]="section() === item ? '2px solid var(--foreground)' : '2px solid transparent'"
              [style.font-weight]="section() === item ? 600 : null"
            >
              {{ item }}
            </button>
          }
        </nav>
      </header>

      <main class="px-4 md:px-7 py-6 flex-grow-1 mx-auto w-100" style="max-width: 70rem">
        <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
          <div>
            <p class="fg-3 small mb-1">northwind-web</p>
            <h1 class="h2 mb-0" style="letter-spacing: -0.04em">{{ section() }}</h1>
          </div>
          <button sbButton type="button" size="sm">
            <svg lucidePlus [size]="14" aria-hidden="true"></svg>
            Trigger deploy
          </button>
        </div>

        <div sbRow [gutter]="4" class="mb-5">
          @for (stat of stats; track stat.label) {
            <div sbCol [span]="12" [md]="4">
              <div class="border-top pt-3">
                <p class="fg-3 small mb-1">{{ stat.label }}</p>
                <p class="h3 mb-1" style="font-variant-numeric: tabular-nums; letter-spacing: -0.04em">{{ stat.value }}</p>
                <p class="fg-3 small mb-0">{{ stat.note }}</p>
              </div>
            </div>
          }
        </div>

        <ul class="list-unstyled mb-0">
          @for (d of deployments; track d.id) {
            <li class="border-top py-3 d-flex flex-wrap align-items-center justify-content-between gap-3">
              <div>
                <p class="mb-0 fw-medium">{{ d.commit }}</p>
                <p class="fg-3 small mb-0 font-monospace">{{ d.id }} · {{ d.branch }}</p>
              </div>
              <div class="d-flex align-items-center gap-3">
                <span sbBadge [variant]="d.state === 'Ready' ? 'default' : 'secondary'">{{ d.state }}</span>
                <span class="fg-3 small font-monospace">{{ d.duration }}</span>
              </div>
            </li>
          }
        </ul>
      </main>
    </div>
  `,
})
export class TopNavPage {
  protected readonly sections = sections;
  protected readonly deployments = deployments;
  protected readonly stats = stats;
  protected readonly section = signal("Deployments");
}
