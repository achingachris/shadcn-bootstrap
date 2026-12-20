import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideBold, LucideItalic, LucideLink2, LucideList, LucidePaperclip, LucideUnderline } from "@lucide/angular";
import { SbAttachmentImports } from "@/components/ui/attachment";
import { SbButton } from "@/components/ui/button";
import { SbButtonGroup } from "@/components/ui/button-group";
import { SbChipImports } from "@/components/ui/chip";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbTextarea } from "@/components/ui/textarea";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-compose-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideBold,
    LucideItalic,
    LucideLink2,
    LucideList,
    LucidePaperclip,
    LucideUnderline,
    SbAttachmentImports,
    SbButton,
    SbButtonGroup,
    SbChipImports,
    SbFieldImports,
    SbInput,
    SbTextarea,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 44rem">
      <header class="mb-4 d-flex align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Compose</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">New email</h1>
        </div>
        @if (draftSaved()) {
          <span class="fg-3 small">Draft saved</span>
        }
      </header>

      <form
        class="border p-4 d-flex flex-column gap-4"
        style="border-radius: var(--radius)"
        (submit)="$event.preventDefault(); draftSaved.set(false)"
      >
        <sb-field-group>
          <sb-field>
            <div class="d-flex align-items-center justify-content-between gap-2 mb-2">
              <label sbFieldLabel for="email-to" class="mb-0">To</label>
              <button sbButton type="button" variant="ghost" size="sm" (click)="ccOpen.set(!ccOpen())">
                {{ ccOpen() ? "Hide Cc" : "Cc" }}
              </button>
            </div>
            <div class="d-flex flex-wrap gap-2 align-items-center border px-2 py-2" style="border-radius: var(--radius)">
              @for (addr of to(); track addr) {
                <span sbChip>
                  {{ addr }}
                  <button sbChipRemove [aria-label]="'Remove ' + addr" (click)="removeRecipient(addr)"></button>
                </span>
              }
              <input
                sbInput
                id="email-to"
                class="border-0 shadow-none flex-grow-1"
                style="min-width: 10rem"
                placeholder="Add recipient"
                aria-label="Add recipient"
                (keydown)="onRecipientKeydown($event)"
              />
            </div>
          </sb-field>
          @if (ccOpen()) {
            <sb-field>
              <label sbFieldLabel for="email-cc">Cc</label>
              <input sbInput id="email-cc" placeholder="optional@" autocomplete="off" />
            </sb-field>
          }
          <sb-field>
            <label sbFieldLabel for="email-subject">Subject</label>
            <input sbInput id="email-subject" [value]="subject()" (input)="subject.set(valueOf($event))" />
          </sb-field>
          <sb-field>
            <label sbFieldLabel for="email-body">Message</label>
            <sb-button-group class="mb-2">
              <button sbButton type="button" size="icon-sm" variant="outline" aria-label="Bold"><svg lucideBold [size]="14"></svg></button>
              <button sbButton type="button" size="icon-sm" variant="outline" aria-label="Italic"><svg lucideItalic [size]="14"></svg></button>
              <button sbButton type="button" size="icon-sm" variant="outline" aria-label="Underline"><svg lucideUnderline [size]="14"></svg></button>
              <button sbButton type="button" size="icon-sm" variant="outline" aria-label="List"><svg lucideList [size]="14"></svg></button>
              <button sbButton type="button" size="icon-sm" variant="outline" aria-label="Insert link"><svg lucideLink2 [size]="14"></svg></button>
            </sb-button-group>
            <textarea sbTextarea id="email-body" rows="8" [value]="body()" (input)="body.set(valueOf($event))"></textarea>
          </sb-field>
        </sb-field-group>

        <sb-attachment-group aria-label="Attachments" class="d-flex flex-wrap gap-2">
          <sb-attachment size="sm" class="border px-2 py-1 d-flex align-items-center gap-2" style="border-radius: var(--radius)">
            <sb-attachment-media><svg lucidePaperclip [size]="14" aria-hidden="true"></svg></sb-attachment-media>
            <sb-attachment-content><sb-attachment-title class="small mb-0">friday-note.md</sb-attachment-title></sb-attachment-content>
          </sb-attachment>
          <button sbButton type="button" variant="outline" size="sm">
            <svg lucidePaperclip [size]="14" aria-hidden="true"></svg>
            Attach
          </button>
        </sb-attachment-group>

        <div class="d-flex flex-wrap gap-2">
          <button sbButton type="submit">Send</button>
          <button sbButton type="button" variant="outline" (click)="draftSaved.set(true)">Save draft</button>
          <button sbButton type="button" variant="ghost">Discard</button>
        </div>
      </form>
    </main>
  `,
})
export class ComposePage {
  protected readonly to = signal(["mei@acme.com", "samir@acme.com"]);
  protected readonly ccOpen = signal(false);
  protected readonly subject = signal("Friday note draft #19");
  protected readonly body = signal("Three shipped items ready to edit before 16:00.\n\n");
  protected readonly draftSaved = signal(false);

  protected removeRecipient(addr: string) {
    this.to.update((prev) => prev.filter((x) => x !== addr));
  }

  // Enter adds the typed address as a chip and clears the field.
  protected onRecipientKeydown(event: KeyboardEvent) {
    if (event.key !== "Enter") return;
    event.preventDefault();
    const input = event.currentTarget as HTMLInputElement;
    const value = input.value.trim();
    if (!value) return;
    this.to.update((prev) => [...prev, value]);
    input.value = "";
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }
}
