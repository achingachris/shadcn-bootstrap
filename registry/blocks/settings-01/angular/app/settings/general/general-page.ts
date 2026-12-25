import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbSelectImports } from "@/components/ui/select";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-general-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbRow, SbCol, SbFieldImports, SbInput, SbSelectImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 42rem">
      <header class="border-bottom pb-4 mb-5">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">General</h1>
        <p class="fg-3 mb-0">Workspace identity, public URL, language, and time zone.</p>
      </header>

      <form class="d-flex flex-column gap-5" (submit)="onSubmit($event)">
        <sb-field-group>
          <sb-field>
            <label sbFieldLabel for="ws-name">Workspace name</label>
            <input sbInput id="ws-name" value="Northwind" required autocomplete="organization" />
          </sb-field>
          <sb-field>
            <label sbFieldLabel for="ws-url">Workspace URL</label>
            <div class="d-flex align-items-center gap-2">
              <span class="fg-3 small font-monospace flex-shrink-0">app.northwind.com/</span>
              <input sbInput id="ws-url" value="northwind" class="font-monospace" required />
            </div>
            <sb-field-description>Used on invites and shared links. Letters, numbers, and hyphens only.</sb-field-description>
          </sb-field>
        </sb-field-group>

        <div sbRow class="g-4">
          <div sbCol [span]="12" [md]="6">
            <sb-field>
              <label sbFieldLabel id="ws-lang-label">Language</label>
              <sb-select value="en">
                <button sbSelectTrigger aria-labelledby="ws-lang-label">
                  <span sbSelectValue placeholder="Choose a language"></span>
                </button>
                <div sbSelectContent>
                  <button sbSelectItem value="en">English</button>
                  <button sbSelectItem value="fr">French</button>
                  <button sbSelectItem value="de">German</button>
                  <button sbSelectItem value="es">Spanish</button>
                  <button sbSelectItem value="pt">Portuguese</button>
                </div>
              </sb-select>
            </sb-field>
          </div>
          <div sbCol [span]="12" [md]="6">
            <sb-field>
              <label sbFieldLabel id="ws-tz-label">Time zone</label>
              <sb-select value="africa-nairobi">
                <button sbSelectTrigger aria-labelledby="ws-tz-label">
                  <span sbSelectValue placeholder="Choose a time zone"></span>
                </button>
                <div sbSelectContent>
                  <button sbSelectItem value="africa-nairobi">Africa/Nairobi (EAT)</button>
                  <button sbSelectItem value="utc">UTC</button>
                  <button sbSelectItem value="america-new-york">America/New_York (ET)</button>
                  <button sbSelectItem value="europe-london">Europe/London (GMT)</button>
                  <button sbSelectItem value="asia-tokyo">Asia/Tokyo (JST)</button>
                </div>
              </sb-select>
            </sb-field>
          </div>
        </div>

        <div class="d-flex align-items-center gap-3 border-top pt-4">
          <button sbButton type="submit">Save changes</button>
          @if (saved()) {
            <span role="status" class="fg-3 small">Saved.</span>
          }
        </div>
      </form>
    </main>
  `,
})
export class GeneralPage {
  protected readonly saved = signal(false);

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.saved.set(true);
  }
}
