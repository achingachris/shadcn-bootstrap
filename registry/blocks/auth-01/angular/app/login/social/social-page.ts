import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideArrowRight, LucideKeyRound } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";

// Each provider's brand mark, drawn as one filled path in a 16px, 24-unit box.
const providers = [
  {
    id: "github",
    name: "GitHub",
    note: "Recommended for engineering teams",
    path: "M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.23 1.84 1.23 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5Z",
  },
  {
    id: "google",
    name: "Google",
    note: "Workspace or personal account",
    path: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48Z",
  },
  {
    id: "apple",
    name: "Apple",
    note: "Hide My Email supported",
    path: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09ZM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701Z",
  },
  {
    id: "microsoft",
    name: "Microsoft",
    note: "Entra ID or personal account",
    path: "M2 2h9.5v9.5H2V2Zm10.5 0H22v9.5h-9.5V2ZM2 12.5h9.5V22H2v-9.5Zm10.5 0H22V22h-9.5v-9.5Z",
  },
];

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-social-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, LucideKeyRound, SbButton, SbFieldImports, SbRow, SbCol, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex">
      <div sbRow [gutter]="0" class="w-100 flex-grow-1">
        <div
          sbCol
          [span]="12"
          [lg]="5"
          class="d-flex flex-column justify-content-between p-7 lg:p-11"
          style="background: var(--foreground); color: var(--background)"
        >
          <p class="fw-semibold mb-0">Acme</p>
          <div class="my-5" style="max-width: 24rem">
            <h1
              class="mb-3"
              style="color: inherit; font-size: clamp(2.25rem, 4vw, 3.25rem); letter-spacing: -0.045em; line-height: 0.98"
            >
              One key, fewer passwords.
            </h1>
            <p class="mb-0" style="opacity: 0.78; line-height: 1.55">
              Sign in with the provider your team already trusts. Password managers and passkeys work everywhere.
            </p>
          </div>
          <p class="small mb-0" style="opacity: 0.65">No extra password to remember or rotate.</p>
        </div>
        <div sbCol [span]="12" [lg]="7" class="d-flex align-items-center justify-content-center p-7 lg:p-11">
          <div class="w-100 d-flex flex-column gap-4" style="max-width: 26rem">
            <div>
              <h2 class="h3 mb-1" style="letter-spacing: -0.03em">Sign in to Acme</h2>
              <p class="fg-3 mb-0">Pick a provider to continue, or use your work email.</p>
            </div>

            @if (selected(); as provider) {
              <div role="status" class="border-top border-bottom py-3 d-flex align-items-center justify-content-between gap-3">
                <p class="mb-0 small">
                  Continuing with <strong>{{ provider }}</strong>. Complete the prompt in the provider window.
                </p>
                <button sbButton type="button" variant="ghost" size="sm" (click)="selected.set(null)">Cancel</button>
              </div>
            }

            <div class="d-flex flex-column gap-2">
              @for (provider of providers; track provider.id) {
                <button
                  sbButton
                  type="button"
                  variant="outline"
                  class="w-100 justify-content-between px-3"
                  style="min-height: 3rem"
                  (click)="choose(provider.name)"
                >
                  <span class="d-flex align-items-center gap-3">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path [attr.d]="provider.path" />
                    </svg>
                    <span>Continue with {{ provider.name }}</span>
                  </span>
                  <svg lucideArrowRight [size]="15" aria-hidden="true"></svg>
                </button>
              }
            </div>

            <sb-field-separator>Or continue with email</sb-field-separator>

            @if (sent()) {
              <div role="status" class="border-top pt-3 d-flex flex-column gap-2">
                <p class="mb-0 fw-medium">Sign-in link sent to {{ email() }}</p>
                <p class="fg-3 small mb-0">Open the link on this device to finish signing in.</p>
                <div>
                  <button sbButton type="button" variant="ghost" size="sm" class="px-0" (click)="sent.set(false)">
                    Use another address
                  </button>
                </div>
              </div>
            } @else {
              <form (submit)="onSubmit($event)">
                <sb-field-group>
                  <sb-field>
                    <label sbFieldLabel for="social-login-email">Work email</label>
                    <input
                      sbInput
                      id="social-login-email"
                      type="email"
                      autocomplete="email"
                      required
                      placeholder="amina@northwind.com"
                      [value]="email()"
                      (input)="email.set(valueOf($event))"
                    />
                    <sb-field-description>We will email a one-time link instead of asking for a password.</sb-field-description>
                  </sb-field>
                  <button sbButton type="submit" class="w-100">Email sign-in link</button>
                </sb-field-group>
              </form>
            }

            <p class="fg-3 small mb-0 d-flex align-items-center gap-2">
              <svg lucideKeyRound [size]="14" aria-hidden="true"></svg>
              <span>Have a hardware key? <a href="#">Sign in with a passkey</a></span>
            </p>
          </div>
        </div>
      </div>
    </main>
  `,
})
export class SocialPage {
  protected readonly providers = providers;
  protected readonly selected = signal<string | null>(null);
  protected readonly email = signal("");
  protected readonly sent = signal(false);

  protected choose(name: string) {
    this.sent.set(false);
    this.selected.set(name);
  }

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.selected.set(null);
    this.sent.set(true);
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
