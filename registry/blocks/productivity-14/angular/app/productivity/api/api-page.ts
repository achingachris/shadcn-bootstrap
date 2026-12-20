import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideSend } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbTabsImports } from "@/components/ui/tabs";
import { SbTextarea } from "@/components/ui/textarea";

const sampleResponse = `{
  "ok": true,
  "data": {
    "id": "dep_1842",
    "status": "ready",
    "durationMs": 41200
  }
}`;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-api-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSend, SbBadge, SbButton, SbFieldImports, SbRow, SbCol, SbInput, SbTabsImports, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
      <header>
        <p class="fg-3 small mb-1">Developer tools</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">API playground</h1>
      </header>

      <div class="d-flex flex-wrap gap-2">
        <select class="form-control" aria-label="HTTP method" style="width: 7rem" (change)="onMethod($event)">
          @for (item of methods; track item) {
            <option [value]="item" [selected]="item === method()">{{ item }}</option>
          }
        </select>
        <input
          sbInput
          aria-label="Request URL"
          class="flex-grow-1"
          style="min-width: 16rem"
          [value]="url()"
          (input)="url.set(valueOf($event))"
        />
        <button sbButton type="button" size="sm" [disabled]="loading() || !url().trim()" (click)="send()">
          <svg lucideSend [size]="14" aria-hidden="true"></svg>
          {{ loading() ? "Sending..." : "Send" }}
        </button>
      </div>

      <div sbRow class="g-4">
        <div sbCol [lg]="6">
          <sb-tabs value="headers">
            <sb-tabs-list>
              <button sbTabsTrigger value="headers">Headers</button>
              <button sbTabsTrigger value="body">Body</button>
            </sb-tabs-list>
            <sb-tabs-content value="headers" class="pt-3">
              <sb-field>
                <label sbFieldLabel for="api-headers">Request headers</label>
                <textarea
                  sbTextarea
                  id="api-headers"
                  rows="12"
                  class="font-monospace"
                  style="font-size: 0.8125rem"
                  [value]="headers()"
                  (input)="headers.set(valueOf($event))"
                ></textarea>
              </sb-field>
            </sb-tabs-content>
            <sb-tabs-content value="body" class="pt-3">
              <sb-field>
                <label sbFieldLabel for="api-body">Request body</label>
                <textarea
                  sbTextarea
                  id="api-body"
                  rows="12"
                  class="font-monospace"
                  style="font-size: 0.8125rem"
                  [disabled]="method() === 'GET'"
                  [value]="body()"
                  (input)="body.set(valueOf($event))"
                ></textarea>
              </sb-field>
            </sb-tabs-content>
          </sb-tabs>
        </div>

        <div sbCol [lg]="6">
          <section class="border h-100 d-flex flex-column" style="border-radius: var(--radius)">
            <div class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between">
              <h2 class="h6 mb-0">Response</h2>
              @if (status()) {
                <span sbBadge variant="outline">{{ status() }}</span>
              } @else {
                <span class="fg-3 small">Waiting</span>
              }
            </div>
            <pre
              class="flex-grow-1 mb-0 p-4 font-monospace small overflow-auto"
              style="white-space: pre-wrap; min-height: 16rem"
            >{{ response() || "Send a request to inspect the response body." }}</pre>
          </section>
        </div>
      </div>
    </main>
  `,
})
export class ApiPage {
  protected readonly methods = ["GET", "POST", "PUT", "PATCH", "DELETE"];
  protected readonly method = signal("GET");
  protected readonly url = signal("https://api.example.com/v1/deployments/dep_1842");
  protected readonly headers = signal('{\n  "Authorization": "Bearer ••••••••"\n}');
  protected readonly body = signal('{\n  "force": false\n}');
  protected readonly response = signal("");
  protected readonly status = signal<string | null>(null);
  protected readonly loading = signal(false);

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  protected onMethod(event: Event) {
    this.method.set((event.target as HTMLSelectElement).value);
  }

  protected send() {
    this.loading.set(true);
    window.setTimeout(() => {
      this.status.set("200 OK");
      this.response.set(sampleResponse);
      this.loading.set(false);
    }, 400);
  }
}
