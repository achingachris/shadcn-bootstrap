import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCamera } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbTextarea } from "@/components/ui/textarea";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-profile-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCamera, SbAvatarImports, SbButton, SbRow, SbCol, SbFieldImports, SbInput, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 52rem">
      <header class="border-bottom pb-4 mb-5">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Profile</h1>
        <p class="fg-3 mb-0">How you appear to teammates across the workspace.</p>
      </header>

      <form class="d-flex flex-column gap-5" (submit)="onSubmit($event)">
        <div sbRow class="g-5 align-items-start">
          <div sbCol [span]="12" [md]="4">
            <div class="d-flex flex-column align-items-start gap-3">
              <sb-avatar style="width: 5.5rem; height: 5.5rem">
                <img sbAvatarImage src="/placeholder.svg" alt="" />
                <sb-avatar-fallback class="fs-xl">AO</sb-avatar-fallback>
              </sb-avatar>
              <div>
                <p class="fw-medium mb-1">Avatar</p>
                <p class="fg-3 small mb-3">PNG or JPG up to 2 MB. Square crops work best.</p>
                <button sbButton type="button" variant="outline" size="sm">
                  <svg lucideCamera [size]="14" aria-hidden="true"></svg>
                  Change photo
                </button>
              </div>
            </div>
          </div>
          <div sbCol [span]="12" [md]="8">
            <sb-field-group>
              <sb-field>
                <label sbFieldLabel for="profile-name">Display name</label>
                <input sbInput id="profile-name" value="Amara Osei" required autocomplete="name" />
              </sb-field>
              <sb-field>
                <label sbFieldLabel for="profile-title">Title</label>
                <input sbInput id="profile-title" value="Head of Product" autocomplete="organization-title" />
              </sb-field>
              <sb-field>
                <label sbFieldLabel for="profile-bio">Bio</label>
                <textarea sbTextarea id="profile-bio" rows="4">Building calm tools for busy teams. Based in Mombasa.</textarea>
                <sb-field-description>Shown on your profile and in mention cards. Keep it under 160 characters.</sb-field-description>
              </sb-field>
              <sb-field>
                <label sbFieldLabel for="profile-website">Website</label>
                <input sbInput id="profile-website" type="url" value="https://amara.dev" placeholder="https://" />
              </sb-field>
              <sb-field>
                <label sbFieldLabel for="profile-twitter">X / Twitter</label>
                <input sbInput id="profile-twitter" value="@amaraosei" class="font-monospace" />
              </sb-field>
            </sb-field-group>
          </div>
        </div>

        <div class="d-flex align-items-center gap-3 border-top pt-4">
          <button sbButton type="submit">Save profile</button>
          @if (saved()) {
            <span role="status" class="fg-3 small">Profile updated.</span>
          }
        </div>
      </form>
    </main>
  `,
})
export class ProfilePage {
  protected readonly saved = signal(false);

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.saved.set(true);
  }
}
