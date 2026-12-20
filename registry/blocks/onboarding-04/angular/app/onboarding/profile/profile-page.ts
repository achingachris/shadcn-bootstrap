import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideArrowLeft, LucideArrowRight, LucideCheck } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbNativeSelectImports } from "@/components/ui/native-select";
import { SbStepperImports } from "@/components/ui/stepper";
import { SbSwitch } from "@/components/ui/switch";
import { SbTextarea } from "@/components/ui/textarea";

const steps = [
  { step: 1, title: "Identity", description: "How teammates recognize you" },
  { step: 2, title: "Role & team", description: "Default views and mentions" },
  { step: 3, title: "Working hours", description: "Quiet hours and digest timing" },
];

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AO";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-profile-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideArrowLeft,
    LucideArrowRight,
    LucideCheck,
    SbAvatarImports,
    SbButton,
    SbFieldImports,
    SbRow,
    SbCol,
    SbInput,
    SbNativeSelectImports,
    SbStepperImports,
    SbTextarea,
    SbSwitch,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <div class="w-100" style="max-width: 58rem">
        <header class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
          <span class="fw-semibold">Acme</span>
          <span class="fg-3 small" style="font-variant-numeric: tabular-nums">
            {{ done() ? "Profile complete" : "Step " + step() + " of " + steps.length }}
          </span>
        </header>

        <div sbRow [gutter]="6" class="align-items-start">
          <div sbCol [span]="12" [lg]="4">
            <div class="d-flex flex-column gap-4">
              <div class="d-flex align-items-center gap-3">
                <sb-avatar size="lg">
                  <sb-avatar-fallback>{{ initialsOf(fullName()) }}</sb-avatar-fallback>
                </sb-avatar>
                <div class="min-w-0">
                  <p class="mb-0 fw-medium text-truncate">{{ fullName() || "Your name" }}</p>
                  <p class="fg-3 small mb-0 text-truncate">&#64;{{ handle() || "handle" }} · {{ role() }}</p>
                </div>
              </div>

              <ol sbStepper [value]="done() ? steps.length + 1 : step()" orientation="vertical">
                @for (item of steps; track item.step) {
                  <li sbStepperItem [step]="item.step">
                    <sb-stepper-indicator />
                    <div>
                      <sb-stepper-title>{{ item.title }}</sb-stepper-title>
                      <sb-stepper-description>{{ item.description }}</sb-stepper-description>
                    </div>
                  </li>
                }
              </ol>
            </div>
          </div>

          <div sbCol [span]="12" [lg]="8">
            @if (done()) {
              <section role="status" class="border-top pt-4 d-flex flex-column gap-4">
                <svg lucideCheck [size]="24" aria-hidden="true"></svg>
                <div>
                  <h1 class="h2 mb-2" style="letter-spacing: -0.04em">Profile saved</h1>
                  <p class="fg-3 mb-0">{{ fullName() }} (&#64;{{ handle() }}) · {{ role() }} · {{ timezone() }}</p>
                </div>
                <div class="d-flex flex-wrap gap-2">
                  <a sbButton href="#">Continue to workspace</a>
                  <button sbButton type="button" variant="outline" (click)="editAnswers()">Edit answers</button>
                </div>
              </section>
            } @else {
              <form class="border-top pt-4 d-flex flex-column gap-4" (submit)="onSubmit($event)">
                <div>
                  <p class="fg-3 small mb-1">{{ steps[step() - 1].title }}</p>
                  <h1 class="h2 mb-0" style="letter-spacing: -0.04em">
                    {{
                      step() === 1
                        ? "How should teammates see you?"
                        : step() === 2
                          ? "What do you work on?"
                          : "Set your working rhythm"
                    }}
                  </h1>
                </div>

                @if (step() === 1) {
                  <sb-field-group>
                    <sb-field>
                      <label sbFieldLabel for="wizard-name">Full name</label>
                      <input
                        sbInput
                        id="wizard-name"
                        autocomplete="name"
                        required
                        [value]="fullName()"
                        (input)="fullName.set(valueOf($event))"
                      />
                    </sb-field>
                    <sb-field>
                      <label sbFieldLabel for="wizard-handle">Handle</label>
                      <input
                        sbInput
                        id="wizard-handle"
                        autocomplete="username"
                        required
                        [value]="handle()"
                        (input)="handle.set(valueOf($event))"
                      />
                      <sb-field-description>Used when someone mentions you on a review line.</sb-field-description>
                    </sb-field>
                  </sb-field-group>
                } @else if (step() === 2) {
                  <sb-field-group>
                    <sb-field>
                      <label sbFieldLabel for="wizard-role">Primary discipline</label>
                      <select sbNativeSelect id="wizard-role" [value]="role()" (change)="role.set(valueOf($event))">
                        <option sbNativeSelectOption value="Product">Product</option>
                        <option sbNativeSelectOption value="Engineering">Engineering</option>
                        <option sbNativeSelectOption value="Design">Design</option>
                        <option sbNativeSelectOption value="Operations">Operations</option>
                      </select>
                    </sb-field>
                    <sb-field>
                      <label sbFieldLabel for="wizard-bio">Short bio</label>
                      <textarea sbTextarea id="wizard-bio" rows="3" [value]="bio()" (input)="bio.set(valueOf($event))"></textarea>
                      <sb-field-description>Shown on your author card and member directory.</sb-field-description>
                    </sb-field>
                  </sb-field-group>
                } @else {
                  <sb-field-group>
                    <sb-field>
                      <label sbFieldLabel for="wizard-tz">Timezone</label>
                      <select sbNativeSelect id="wizard-tz" [value]="timezone()" (change)="timezone.set(valueOf($event))">
                        <option sbNativeSelectOption value="Africa/Nairobi">Africa/Nairobi (EAT)</option>
                        <option sbNativeSelectOption value="Europe/London">Europe/London (GMT)</option>
                        <option sbNativeSelectOption value="America/New_York">America/New_York (EST)</option>
                        <option sbNativeSelectOption value="Asia/Tokyo">Asia/Tokyo (JST)</option>
                      </select>
                    </sb-field>
                    <div class="d-flex align-items-center justify-content-between gap-3 border-top pt-3">
                      <div>
                        <p id="wizard-digest-label" class="mb-0 fw-medium">Send me the Friday summary</p>
                        <p class="fg-3 small mb-0">One email at the end of your week with everything that closed.</p>
                      </div>
                      <sb-switch aria-labelledby="wizard-digest-label" [(checked)]="fridayDigest" />
                    </div>
                  </sb-field-group>
                }

                <div class="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
                  <button sbButton type="button" variant="outline" [disabled]="step() === 1" (click)="back()">
                    <svg lucideArrowLeft [size]="15" aria-hidden="true"></svg>
                    Back
                  </button>
                  <div class="d-flex align-items-center gap-2">
                    <button sbButton type="button" variant="ghost" (click)="next()">Skip</button>
                    <button sbButton type="submit">
                      {{ step() === steps.length ? "Finish setup" : "Continue" }}
                      <svg lucideArrowRight [size]="15" aria-hidden="true"></svg>
                    </button>
                  </div>
                </div>
              </form>
            }
          </div>
        </div>
      </div>
    </main>
  `,
})
export class ProfilePage {
  protected readonly steps = steps;
  protected readonly initialsOf = initialsOf;
  protected readonly step = signal(1);
  protected readonly done = signal(false);
  protected readonly fullName = signal("Amina Okonkwo");
  protected readonly handle = signal("amina");
  protected readonly role = signal("Product");
  protected readonly bio = signal("Leads product briefs and weekly release reviews.");
  protected readonly timezone = signal("Africa/Nairobi");
  protected readonly fridayDigest = signal(true);

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).value;
  }

  protected next() {
    if (this.step() < steps.length) this.step.update((value) => value + 1);
    else this.done.set(true);
  }

  protected back() {
    this.step.update((value) => Math.max(1, value - 1));
  }

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.next();
  }

  protected editAnswers() {
    this.done.set(false);
    this.step.set(1);
  }
}
