import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideMegaphone } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbGridImports } from "@/components/ui/grid";
import { SbTextarea } from "@/components/ui/textarea";

interface Update {
  id: string;
  time: string;
  status: string;
  body: string;
}

const seed: Update[] = [
  {
    id: "u1",
    time: "14:42",
    status: "Investigating",
    body: "Elevated error rates on the docs CDN. Engineering is checking the latest deploy.",
  },
  {
    id: "u2",
    time: "14:55",
    status: "Identified",
    body: "Root cause is a bad edge cache key after the 0.0.6 docs build. Rollback started.",
  },
  {
    id: "u3",
    time: "15:08",
    status: "Monitoring",
    body: "Rollback complete. Traffic is recovering. Watching error budget for 30 minutes.",
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-incident-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideMegaphone, SbBadge, SbButton, SbFieldImports, SbGridImports, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 72rem">
      <header class="d-flex flex-wrap align-items-start justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">INC-204 · Open</p>
          <h1 class="h2 mb-2" style="letter-spacing: -0.04em">Docs CDN elevated errors</h1>
          <div class="d-flex flex-wrap gap-2">
            <span sbBadge variant="destructive">{{ severity() }}</span>
            <span sbBadge variant="outline">Customer facing</span>
            <span sbBadge variant="outline">Started 14:38</span>
          </div>
        </div>
        <select class="form-control" aria-label="Severity" style="width: 8rem" (change)="onSeverityChange($event)">
          @for (option of severities; track option) {
            <option [selected]="option === severity()">{{ option }}</option>
          }
        </select>
      </header>

      <div sbRow class="g-4">
        <div sbCol [lg]="4">
          <aside
            class="p-4 d-flex flex-column gap-3 h-100"
            style="background: var(--foreground); color: var(--background); border-radius: var(--radius)"
          >
            <h2 class="h6 mb-0" style="color: inherit">Impact</h2>
            <p class="small mb-0" style="color: inherit; opacity: 0.85">
              About 18% of docs page loads are failing with 502s in eu-west. npm package installs are unaffected.
            </p>
            <dl class="small mb-0 d-flex flex-column gap-2">
              <div class="d-flex justify-content-between gap-3">
                <dt class="mb-0" style="opacity: 0.7">Affected</dt>
                <dd class="mb-0">Docs site</dd>
              </div>
              <div class="d-flex justify-content-between gap-3">
                <dt class="mb-0" style="opacity: 0.7">Commander</dt>
                <dd class="mb-0">Amara Osei</dd>
              </div>
              <div class="d-flex justify-content-between gap-3">
                <dt class="mb-0" style="opacity: 0.7">Next check</dt>
                <dd class="mb-0">15:30</dd>
              </div>
            </dl>
          </aside>
        </div>

        <div sbCol [lg]="8" class="d-flex flex-column gap-4">
          <form class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)" (submit)="postUpdate($event)">
            <sb-field>
              <label sbFieldLabel for="incident-update">Post an update</label>
              <textarea
                sbTextarea
                id="incident-update"
                rows="3"
                [value]="draft()"
                (input)="onDraftInput($event)"
                placeholder="What changed since the last update?"
              ></textarea>
            </sb-field>
            <div class="d-flex justify-content-end">
              <button sbButton type="submit" size="sm" [disabled]="!draft().trim()">
                <svg lucideMegaphone [size]="14" aria-hidden="true"></svg>
                Publish update
              </button>
            </div>
          </form>

          <section class="d-flex flex-column gap-0">
            <h2 class="h6 mb-3">Timeline</h2>
            <ol class="list-unstyled mb-0">
              @for (item of updates(); track item.id; let idx = $index, last = $last) {
                <li class="d-flex gap-3">
                  <div class="d-flex flex-column align-items-center">
                    <span
                      class="border rounded-circle bg-body"
                      style="width: 0.65rem; height: 0.65rem; margin-top: 0.35rem"
                    ></span>
                    @if (!last) {
                      <span class="flex-grow-1 border-start" style="width: 1px"></span>
                    }
                  </div>
                  <div class="pb-4" [class.pb-0]="last">
                    <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
                      <span class="font-monospace small">{{ item.time }}</span>
                      <span sbBadge variant="outline">{{ item.status }}</span>
                    </div>
                    <p class="small mb-0">{{ item.body }}</p>
                  </div>
                </li>
              }
            </ol>
          </section>
        </div>
      </div>
    </main>
  `,
})
export class IncidentPage {
  protected readonly severities = ["SEV-1", "SEV-2", "SEV-3"];
  protected readonly updates = signal<Update[]>(seed);
  protected readonly draft = signal("");
  protected readonly severity = signal("SEV-2");

  protected onSeverityChange(event: Event) {
    this.severity.set((event.target as HTMLSelectElement).value);
  }

  protected onDraftInput(event: Event) {
    this.draft.set((event.target as HTMLTextAreaElement).value);
  }

  protected postUpdate(event: Event) {
    event.preventDefault();
    const body = this.draft().trim();
    if (!body) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    this.updates.update((prev) => [{ id: `u${Date.now()}`, time, status: "Update", body }, ...prev]);
    this.draft.set("");
  }
}
