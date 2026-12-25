import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideCreditCard, LucideLogOut, LucideSettings, LucideUser } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-user-menu",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCreditCard, LucideLogOut, LucideSettings, LucideUser, SbAvatarImports, SbButton, SbDropdownMenuImports],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column">
      <header class="d-flex align-items-center gap-3 border-bottom px-4" style="height: 3.5rem">
        <span class="fw-medium">Acme</span>
        <sb-dropdown-menu class="ms-auto">
          <button
            type="button"
            sbButton
            sbDropdownMenuTrigger
            variant="ghost"
            class="gap-2 px-2"
            data-bs-placement="bottom-end"
            data-bs-offset="0,8"
          >
            <sb-avatar size="sm">
              <sb-avatar-fallback>AO</sb-avatar-fallback>
            </sb-avatar>
            <span class="d-none sm:d-inline">Amina Okonkwo</span>
          </button>
          <sb-dropdown-menu-content style="width: 16rem">
            <sb-dropdown-menu-label class="fw-normal">
              <span class="d-block fw-medium">Amina Okonkwo</span>
              <span class="d-block fg-3">amina@acme.com</span>
            </sb-dropdown-menu-label>
            <hr sbDropdownMenuSeparator />
            <button type="button" sbDropdownMenuItem>
              <svg lucideUser></svg>
              Account
            </button>
            <button type="button" sbDropdownMenuItem>
              <svg lucideCreditCard></svg>
              Billing
            </button>
            <button type="button" sbDropdownMenuItem>
              <svg lucideSettings></svg>
              Settings
            </button>
            <hr sbDropdownMenuSeparator />
            <button type="button" sbDropdownMenuItem variant="destructive">
              <svg lucideLogOut></svg>
              Log out
            </button>
          </sb-dropdown-menu-content>
        </sb-dropdown-menu>
      </header>
      <main class="p-7">
        <p class="fg-3 mb-0" style="max-width: 36rem">
          The menu hangs from the avatar. Log out is marked as a destructive action.
        </p>
      </main>
    </div>
  `,
})
export class UserMenu {}
