import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbTextarea } from "@/components/ui/textarea";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbRow, SbCol, SbFieldImports, SbInput, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div sbRow [gutter]="6">
        <div sbCol [span]="12" [lg]="4">
          <h2 class="mb-3" style="letter-spacing: -0.03em">Write to the team</h2>
          <p class="mb-3">Product questions go to the people who build it.</p>
          <p class="mb-1">
            <a href="mailto:hello@acme.com">hello@acme.com</a>
          </p>
          <p class="fg-3 mb-0">14 Moi Avenue, Nairobi</p>
        </div>
        <div sbCol [span]="12" [lg]="7">
          @if (sent()) {
            <div class="border-top pt-4">
              <h3 class="h4 mb-2">We have it</h3>
              <p class="mb-3">A reply comes from a person, on a weekday.</p>
              <button sbButton type="button" variant="outline" (click)="sent.set(false)">Write another note</button>
            </div>
          } @else {
            <form class="d-flex flex-column gap-4 border-top pt-4" (submit)="$event.preventDefault(); sent.set(true)">
              <sb-field-group>
                <sb-field>
                  <label sbFieldLabel for="contact-name">Name</label>
                  <input sbInput id="contact-name" required autocomplete="name" />
                </sb-field>
                <sb-field>
                  <label sbFieldLabel for="contact-email">Email</label>
                  <input sbInput id="contact-email" type="email" required autocomplete="email" />
                </sb-field>
                <sb-field>
                  <label sbFieldLabel for="contact-note">Note</label>
                  <textarea sbTextarea id="contact-note" required rows="5"></textarea>
                </sb-field>
              </sb-field-group>
              <button sbButton type="submit" class="align-self-start">Send the note</button>
            </form>
          }
        </div>
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly sent = signal(false);
}
