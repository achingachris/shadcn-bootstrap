import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

function ageFrom(dob: string) {
  const born = new Date(dob);
  if (Number.isNaN(born.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - born.getFullYear();
  const month = today.getMonth() - born.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < born.getDate())) age -= 1;
  return age;
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-age-gate-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
      <section class="w-100 border rounded-4 p-4 md:p-12 bg-body" style="max-width: 28rem">
        @if (result() === "allowed") {
          <div>
            <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Welcome in</h1>
            <p class="fg-3 mb-4">You meet the age requirement for this catalog.</p>
            <button sbButton type="button" variant="outline" (click)="result.set('idle')">Reset gate</button>
          </div>
        } @else {
          <form class="d-flex flex-column gap-4" (submit)="submit($event)">
            <div>
              <p class="fg-3 small mb-1">Age verification</p>
              <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Confirm your date of birth</h1>
              <p class="fg-3 mb-0">You must be 18 or older to continue.</p>
            </div>

            <sb-field-group>
              <sb-field>
                <label sbFieldLabel for="age-dob">Date of birth</label>
                <input sbInput id="age-dob" type="date" required [value]="dob()" (input)="onDob($event)" />
                <sb-field-description>We only use this check for access. It is not stored.</sb-field-description>
              </sb-field>
            </sb-field-group>

            @if (result() === "blocked") {
              <p class="small mb-0" role="alert" style="color: var(--destructive)">
                You do not meet the age requirement.
              </p>
            }
            @if (result() === "invalid") {
              <p class="small mb-0" role="alert" style="color: var(--destructive)">Enter a valid date of birth.</p>
            }

            <button sbButton type="submit">Continue</button>
          </form>
        }
      </section>
    </main>
  `,
})
export class AgeGatePage {
  protected readonly dob = signal("");
  protected readonly result = signal<"idle" | "allowed" | "blocked" | "invalid">("idle");

  protected onDob(event: Event) {
    this.dob.set((event.target as HTMLInputElement).value);
    this.result.set("idle");
  }

  protected submit(event: Event) {
    event.preventDefault();
    const age = ageFrom(this.dob());
    if (age === null) {
      this.result.set("invalid");
      return;
    }
    this.result.set(age >= 18 ? "allowed" : "blocked");
  }
}
