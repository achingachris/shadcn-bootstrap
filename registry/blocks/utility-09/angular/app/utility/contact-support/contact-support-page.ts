import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideFileText, LucideImage, LucideX } from "@lucide/angular";

import { SbAttachmentImports } from "@/components/ui/attachment";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbNativeSelectImports } from "@/components/ui/native-select";
import { SbTextarea } from "@/components/ui/textarea";

type SupportFile = { id: string; title: string; meta: string; icon: "file" | "image" };

const seedFiles: SupportFile[] = [
  { id: "f1", title: "error-trace.txt", meta: "18 KB", icon: "file" },
  { id: "f2", title: "checkout.png", meta: "240 KB", icon: "image" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-contact-support-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideFileText,
    LucideImage,
    LucideX,
    SbAttachmentImports,
    SbButton,
    SbFieldImports,
    SbInput,
    SbNativeSelectImports,
    SbTextarea,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 40rem">
      <header class="mb-5 border-bottom pb-4">
        <p class="fg-3 small mb-1">Support</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Contact support</h1>
        <p class="fg-3 mb-0">Pick a category and severity, then attach anything that helps diagnose it.</p>
      </header>

      @if (sent()) {
        <div class="border rounded-4 p-4">
          <h2 class="h4 mb-2">Ticket created</h2>
          <p class="fg-3 mb-3">We filed this as SUP-1842. Expect a reply within one business day.</p>
          <button sbButton type="button" variant="outline" (click)="sent.set(false)">Open another ticket</button>
        </div>
      } @else {
        <form class="d-flex flex-column gap-4" (submit)="$event.preventDefault(); sent.set(true)">
          <sb-field-group>
            <sb-field>
              <label sbFieldLabel for="sup-subject">Subject</label>
              <input sbInput id="sup-subject" required value="Checkout fails on Safari" />
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="sup-category">Category</label>
              <select sbNativeSelect id="sup-category">
                <option sbNativeSelectOption value="account">Account access</option>
                <option sbNativeSelectOption value="billing" selected>Billing</option>
                <option sbNativeSelectOption value="bug">Product bug</option>
                <option sbNativeSelectOption value="other">Something else</option>
              </select>
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="sup-severity">Severity</label>
              <select sbNativeSelect id="sup-severity">
                <option sbNativeSelectOption value="low">Low · inconvenience</option>
                <option sbNativeSelectOption value="medium" selected>Medium · workflow blocked</option>
                <option sbNativeSelectOption value="high">High · production outage</option>
              </select>
              <sb-field-description>High severity pages on-call during business hours.</sb-field-description>
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="sup-details">Details</label>
              <textarea sbTextarea id="sup-details" rows="5" required>Safari 19 on macOS. The pay button stays disabled after entering a card.</textarea>
            </sb-field>
          </sb-field-group>

          <div>
            <p class="fw-medium mb-2" id="sup-files-label">Attachments</p>
            <sb-attachment-group aria-labelledby="sup-files-label" class="mb-3">
              @for (file of files(); track file.id) {
                <sb-attachment>
                  <sb-attachment-media>
                    @if (file.icon === "image") {
                      <svg lucideImage [size]="16" aria-hidden="true"></svg>
                    } @else {
                      <svg lucideFileText [size]="16" aria-hidden="true"></svg>
                    }
                  </sb-attachment-media>
                  <sb-attachment-content>
                    <sb-attachment-title>{{ file.title }}</sb-attachment-title>
                    <p sbAttachmentDescription>{{ file.meta }}</p>
                  </sb-attachment-content>
                  <sb-attachment-actions>
                    <button sbAttachmentAction type="button" [attr.aria-label]="'Remove ' + file.title" (click)="removeFile(file.id)">
                      <svg lucideX [size]="14" aria-hidden="true"></svg>
                    </button>
                  </sb-attachment-actions>
                </sb-attachment>
              }
            </sb-attachment-group>
            <button sbAttachmentTrigger type="button" (click)="addFile()">Add another file</button>
          </div>

          <button sbButton type="submit" class="align-self-start">Submit ticket</button>
        </form>
      }
    </main>
  `,
})
export class ContactSupportPage {
  protected readonly files = signal<SupportFile[]>(seedFiles);
  protected readonly sent = signal(false);

  protected removeFile(id: string) {
    this.files.update((prev) => prev.filter((item) => item.id !== id));
  }

  protected addFile() {
    this.files.update((prev) => [
      ...prev,
      { id: `f-${Date.now()}`, title: "console-log.txt", meta: "6 KB", icon: "file" },
    ]);
  }
}
