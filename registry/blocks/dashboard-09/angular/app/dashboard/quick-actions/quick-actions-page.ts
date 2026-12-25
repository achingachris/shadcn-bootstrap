import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideDownload, LucideDynamicIcon, LucideFileText, LucideKey, LucidePlus, LucideShield, LucideUsers } from "@lucide/angular";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbKbdImports } from "@/components/ui/kbd";

const actions = [
  { id: "project", title: "New project", note: "Scaffold a blank workspace brief", keys: ["N", "P"], icon: LucidePlus },
  { id: "invite", title: "Invite member", note: "Send role-scoped email invites", keys: ["I"], icon: LucideUsers },
  { id: "key", title: "Generate API key", note: "Mint a short-lived token", keys: ["G", "K"], icon: LucideKey },
  { id: "report", title: "Export weekly report", note: "Download CSV or PDF summary", keys: ["E"], icon: LucideDownload },
  { id: "policy", title: "Audit permissions", note: "Review active SSO and SCIM roles", keys: ["A"], icon: LucideShield },
  { id: "doc", title: "Draft release notes", note: "Open the markdown changelog editor", keys: ["R"], icon: LucideFileText },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-quick-actions-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, SbRow, SbCol, SbKbdImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 66rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p class="fg-3 small mb-1">Workspace shortcuts</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Quick actions</h1>
        </div>
        @if (lastTriggered(); as title) {
          <span class="fg-3 small" aria-live="polite">
            Opened: <strong class="fg-body">{{ title }}</strong>
          </span>
        }
      </header>

      <div sbRow class="g-3">
        @for (action of actions; track action.id) {
          <div sbCol [sm]="6" [lg]="4">
            <button
              type="button"
              class="w-100 h-100 text-start border bg-body p-4 d-flex flex-column justify-content-between gap-4"
              style="border-radius: var(--radius); cursor: pointer"
              (click)="lastTriggered.set(action.title)"
            >
              <div class="d-flex align-items-center justify-content-between gap-2 w-100">
                <span
                  class="d-inline-flex align-items-center justify-content-center border bg-1"
                  style="width: 2rem; height: 2rem; border-radius: var(--radius)"
                >
                  <svg [lucideIcon]="action.icon" [size]="15" aria-hidden="true"></svg>
                </span>
                <kbd sbKbdGroup>
                  @for (key of action.keys; track key) {
                    <kbd sbKbd>{{ key }}</kbd>
                  }
                </kbd>
              </div>
              <div>
                <span class="fw-medium d-block mb-1">{{ action.title }}</span>
                <span class="fg-3 small d-block">{{ action.note }}</span>
              </div>
            </button>
          </div>
        }
      </div>
    </main>
  `,
})
export class QuickActionsPage {
  protected readonly actions = actions;
  protected readonly lastTriggered = signal<string | null>(null);
}
