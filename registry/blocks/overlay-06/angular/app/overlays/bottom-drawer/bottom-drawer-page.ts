import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideUserPlus } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbDrawerImports } from "@/components/ui/drawer";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbStepperImports } from "@/components/ui/stepper";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-bottom-drawer-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideUserPlus, SbButton, SbDrawerImports, SbFieldImports, SbInput, SbStepperImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 40rem">
        <p class="fg-3 small mb-2">Team · Members</p>
        <h1 class="h3 mb-2" style="letter-spacing: -0.03em">People in Northwind</h1>
        <p class="fg-3 mb-5">Invite someone with a short drawer flow: details, role, then review.</p>

        <ul class="list-unstyled border-top mb-6">
          @for (row of members; track row) {
            <li class="border-bottom py-3">{{ row }}</li>
          }
        </ul>

        <sb-drawer id="overlay-06-invite" direction="bottom">
          <button sbButton sbDrawerTrigger (click)="step.set(1)">
            <svg lucideUserPlus [size]="15" aria-hidden="true"></svg>
            Invite member
          </button>
          <dialog sbDrawerContent>
            <sb-drawer-header>
              <h2 sbDrawerTitle>Invite a member</h2>
              <p sbDrawerDescription>Drag the handle or use Cancel to dismiss.</p>
            </sb-drawer-header>

            <div class="px-4 pb-2">
              <ol sbStepper [value]="step()" orientation="horizontal" class="mb-5">
                <li sbStepperItem [step]="1">
                  <sb-stepper-indicator />
                  <div>
                    <sb-stepper-title>Details</sb-stepper-title>
                    <sb-stepper-description>Name and email</sb-stepper-description>
                  </div>
                </li>
                <li sbStepperItem [step]="2">
                  <sb-stepper-indicator />
                  <div>
                    <sb-stepper-title>Role</sb-stepper-title>
                    <sb-stepper-description>Access level</sb-stepper-description>
                  </div>
                </li>
                <li sbStepperItem [step]="3">
                  <sb-stepper-indicator />
                  <div>
                    <sb-stepper-title>Review</sb-stepper-title>
                    <sb-stepper-description>Send invite</sb-stepper-description>
                  </div>
                </li>
              </ol>

              @if (step() === 1) {
                <div class="d-flex flex-column gap-4">
                  <sb-field>
                    <label sbFieldLabel for="invite-name">Full name</label>
                    <input sbInput id="invite-name" placeholder="Jordan Lee" />
                  </sb-field>
                  <sb-field>
                    <label sbFieldLabel for="invite-email">Work email</label>
                    <input sbInput id="invite-email" type="email" placeholder="jordan@company.com" />
                  </sb-field>
                </div>
              }

              @if (step() === 2) {
                <fieldset class="d-flex flex-column gap-3 border-0 p-0 m-0">
                  <legend class="form-label mb-0">Role</legend>
                  @for (role of roles; track role) {
                    <label class="d-flex align-items-center gap-3 border rounded-3 px-4 py-3">
                      <input type="radio" name="invite-role" class="radio" [checked]="role === 'Editor'" />
                      <span>{{ role }}</span>
                    </label>
                  }
                </fieldset>
              }

              @if (step() === 3) {
                <div class="border rounded-3 p-4">
                  <p class="mb-1 fw-medium">Ready to send</p>
                  <p class="fg-3 small mb-0">
                    An email invite expires in 7 days. The member joins with the role you selected.
                  </p>
                </div>
              }
            </div>

            <sb-drawer-footer>
              <button sbButton sbDrawerClose type="button" variant="outline" (click)="step.set(1)">Cancel</button>
              @if (step() > 1) {
                <button sbButton type="button" variant="ghost" (click)="step.set(step() - 1)">Back</button>
              }
              @if (step() < 3) {
                <button sbButton type="button" (click)="step.set(step() + 1)">Continue</button>
              } @else {
                <button sbButton sbDrawerClose type="button" (click)="step.set(1)">Send invite</button>
              }
            </sb-drawer-footer>
          </dialog>
        </sb-drawer>
      </div>
    </main>
  `,
})
export class BottomDrawerPage {
  protected readonly members = ["Amina Otieno · Admin", "Samir Rahman · Editor", "Leila Kamau · Viewer"];
  protected readonly roles = ["Admin", "Editor", "Viewer"];
  protected readonly step = signal(1);
}
