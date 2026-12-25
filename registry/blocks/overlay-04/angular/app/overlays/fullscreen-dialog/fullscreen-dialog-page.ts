import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideFilePenLine } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbTextarea } from "@/components/ui/textarea";

const sections = [
  ["Summary", "What changed and why it matters to customers."],
  ["Audience", "Who should see this release note first."],
  ["Rollout", "Channels, dates, and owners for the announcement."],
  ["Risks", "Known gaps, workarounds, and support macros."],
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-fullscreen-dialog-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideFilePenLine, SbButton, SbDialogImports, SbFieldImports, SbRow, SbCol, SbInput, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 44rem">
        <p class="fg-3 small mb-2">Docs · Releases</p>
        <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
          <div>
            <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Release notes draft</h1>
            <p class="fg-3 mb-0">Open the editor for a full-screen pass with a sticky save bar.</p>
          </div>
          <sb-dialog id="overlay-04-fullscreen">
            <button sbButton sbDialogTrigger>
              <svg lucideFilePenLine [size]="15" aria-hidden="true"></svg>
              Open editor
            </button>
            <dialog sbDialogContent class="dialog-fullscreen shell" [showCloseButton]="false">
              <div class="header px-7 py-4">
                <sb-dialog-header class="mb-0 p-0 border-0">
                  <h2 sbDialogTitle>Edit release notes</h2>
                  <p sbDialogDescription>Header and footer stay put while the body scrolls.</p>
                </sb-dialog-header>
              </div>
              <div class="body">
                <div sbRow [gutter]="5">
                  <div sbCol [span]="12" [lg]="8">
                    <sb-field-group>
                      <sb-field>
                        <label sbFieldLabel for="release-title">Title</label>
                        <input sbInput id="release-title" value="March reliability refresh" />
                      </sb-field>
                      <sb-field>
                        <label sbFieldLabel for="release-lede">Lede</label>
                        <textarea sbTextarea id="release-lede" rows="4">Faster exports, clearer audit trails, and a quieter notification inbox.</textarea>
                      </sb-field>
                      @for (section of sections; track section[0]) {
                        <sb-field>
                          <label sbFieldLabel [attr.for]="'section-' + section[0]">{{ section[0] }}</label>
                          <textarea sbTextarea [id]="'section-' + section[0]" rows="5" [placeholder]="section[1]"></textarea>
                        </sb-field>
                      }
                    </sb-field-group>
                  </div>
                  <div sbCol [span]="12" [lg]="4">
                    <div class="border rounded-3 p-4 sticky-top" style="top: 1rem">
                      <p class="small fw-medium mb-2">Checklist</p>
                      <ul class="small fg-3 mb-0 ps-3">
                        <li class="mb-2">Link related changelog entries</li>
                        <li class="mb-2">Confirm support macros</li>
                        <li class="mb-0">Schedule customer email</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div class="footer">
                <button sbButton sbDialogClose type="button" variant="outline">Discard</button>
                <button sbButton sbDialogClose type="button">Save draft</button>
              </div>
            </dialog>
          </sb-dialog>
        </div>

        <article class="border-top pt-5">
          <h2 class="h5 mb-2">March reliability refresh</h2>
          <p class="fg-3 mb-0">
            Draft status. Open the full-screen editor to revise sections without losing the page context behind the
            dialog.
          </p>
        </article>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .shell {
        display: flex;
        flex-direction: column;
        height: 100%;
        max-height: 100%;
        padding: 0;
        overflow: hidden;
      }

      .header,
      .footer {
        flex-shrink: 0;
        background: var(--background);
      }

      .header {
        position: sticky;
        top: 0;
        z-index: 1;
        border-block-end: 1px solid var(--border);
      }

      .body {
        flex: 1 1 auto;
        overflow-y: auto;
        padding: 1.5rem 1.75rem;
      }

      .footer {
        position: sticky;
        bottom: 0;
        z-index: 1;
        border-block-start: 1px solid var(--border);
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 0.5rem;
        padding: 1rem 1.75rem;
      }
    }
  `,
})
export class FullscreenDialogPage {
  protected readonly sections = sections;
}
