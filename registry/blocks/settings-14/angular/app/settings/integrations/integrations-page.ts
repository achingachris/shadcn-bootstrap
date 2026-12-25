import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import {
  LucideDynamicIcon,
  LucideGitBranch,
  LucideHash,
  LucideMail,
  LucideMessageSquare,
  type LucideIconInput,
} from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";

type Integration = {
  id: string;
  name: string;
  description: string;
  icon: LucideIconInput;
  connected: boolean;
  detail?: string;
};

const seed: Integration[] = [
  {
    id: "slack",
    name: "Slack",
    description: "Post approvals and digests to a channel.",
    icon: LucideHash,
    connected: true,
    detail: "#product-updates",
  },
  {
    id: "github",
    name: "GitHub",
    description: "Sync pull request status to briefs.",
    icon: LucideGitBranch,
    connected: true,
    detail: "northwind/app",
  },
  {
    id: "linear",
    name: "Linear",
    description: "Create issues from review comments.",
    icon: LucideMessageSquare,
    connected: false,
  },
  {
    id: "resend",
    name: "Resend",
    description: "Send transactional email from automations.",
    icon: LucideMail,
    connected: false,
  },
];

// Each app's icon comes from its data, so it renders through Lucide's dynamic icon (svg[lucideIcon]).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-integrations-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, SbBadge, SbButton, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 52rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Integrations</h1>
        <p class="fg-3 mb-0">Connect apps your workspace uses every day.</p>
      </header>

      <div sbRow [gutter]="3">
        @for (app of apps(); track app.id) {
          <div sbCol [span]="12" [md]="6">
            <article class="border p-4 h-100 d-flex flex-column gap-3" style="border-radius: var(--radius)">
              <div class="d-flex align-items-start justify-content-between gap-3">
                <div class="d-flex align-items-center gap-3">
                  <div
                    class="d-flex align-items-center justify-content-center border"
                    style="width: 2.5rem; height: 2.5rem; border-radius: var(--radius)"
                  >
                    <svg [lucideIcon]="app.icon" [size]="16" aria-hidden="true"></svg>
                  </div>
                  <div>
                    <h2 class="h6 mb-0">{{ app.name }}</h2>
                    @if (app.connected) {
                      <span sbBadge variant="secondary">Connected</span>
                    }
                  </div>
                </div>
              </div>
              <p class="fg-3 small mb-0 flex-grow-1">{{ app.description }}</p>
              @if (app.connected && app.detail) {
                <p class="small mb-0 font-monospace">{{ app.detail }}</p>
              }
              <div class="d-flex flex-wrap gap-2">
                @if (app.connected) {
                  <button sbButton type="button" size="sm" variant="outline">Manage</button>
                  <button sbButton type="button" size="sm" variant="ghost" (click)="toggle(app.id)">Disconnect</button>
                } @else {
                  <button sbButton type="button" size="sm" (click)="toggle(app.id)">Connect</button>
                }
              </div>
            </article>
          </div>
        }
      </div>
    </main>
  `,
})
export class IntegrationsPage {
  protected readonly apps = signal(seed);

  protected toggle(id: string) {
    this.apps.update((prev) =>
      prev.map((app) =>
        app.id === id
          ? {
              ...app,
              connected: !app.connected,
              detail: !app.connected ? "Connected just now" : undefined,
            }
          : app,
      ),
    );
  }
}
