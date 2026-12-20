import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import {
  LucideBadgeCheck,
  LucideBell,
  LucideChevronsUpDown,
  LucideCreditCard,
  LucideLogOut,
  LucideSparkles,
} from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";
import { SbSidebarImports } from "@/components/ui/sidebar";

// The menu's groups (React's DropdownMenuGroup) add no element: Bootstrap's keyboard navigation
// needs the items directly in the menu.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-nav-user",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideBadgeCheck,
    LucideBell,
    LucideChevronsUpDown,
    LucideCreditCard,
    LucideLogOut,
    LucideSparkles,
    SbAvatarImports,
    SbDropdownMenuImports,
    SbSidebarImports,
  ],
  host: { class: "d-contents" },
  template: `
    <ul sbSidebarMenu>
      <li sbSidebarMenuItem>
        <sb-dropdown-menu>
          <!-- shadcn opens it to the right (align start), where a right-hand sidebar leaves no room, so
               Radix flips it to the left: open it on the start side. -->
          <button
            sbSidebarMenuButton
            size="lg"
            sbDropdownMenuTrigger
            data-bs-placement="start-start"
            data-bs-offset="0,4"
            data-bs-strategy="fixed"
          >
            <sb-avatar class="rounded-6">
              <img sbAvatarImage [src]="user().avatar" [alt]="user().name" />
              <sb-avatar-fallback class="rounded-6">CN</sb-avatar-fallback>
            </sb-avatar>
            <span class="d-grid flex-grow-1 text-start fs-sm lh-sm" style="min-width: 0">
              <span class="text-truncate fw-medium">{{ user().name }}</span>
              <span class="text-truncate fs-xs">{{ user().email }}</span>
            </span>
            <svg lucideChevronsUpDown class="ms-auto"></svg>
          </button>
          <sb-dropdown-menu-content class="rounded-6" style="min-width: 14rem">
            <sb-dropdown-menu-label class="p-0 fw-normal">
              <div class="d-flex align-items-center gap-3 px-1 py-2 text-start fs-sm">
                <sb-avatar class="rounded-6">
                  <img sbAvatarImage [src]="user().avatar" [alt]="user().name" />
                  <sb-avatar-fallback class="rounded-6">CN</sb-avatar-fallback>
                </sb-avatar>
                <div class="d-grid flex-grow-1 text-start fs-sm lh-sm" style="min-width: 0">
                  <span class="text-truncate fw-medium">{{ user().name }}</span>
                  <span class="text-truncate fs-xs">{{ user().email }}</span>
                </div>
              </div>
            </sb-dropdown-menu-label>
            <hr sbDropdownMenuSeparator />
            <button type="button" sbDropdownMenuItem>
              <svg lucideSparkles></svg>
              Upgrade to Pro
            </button>
            <hr sbDropdownMenuSeparator />
            <button type="button" sbDropdownMenuItem>
              <svg lucideBadgeCheck></svg>
              Account
            </button>
            <button type="button" sbDropdownMenuItem>
              <svg lucideCreditCard></svg>
              Billing
            </button>
            <button type="button" sbDropdownMenuItem>
              <svg lucideBell></svg>
              Notifications
            </button>
            <hr sbDropdownMenuSeparator />
            <button type="button" sbDropdownMenuItem>
              <svg lucideLogOut></svg>
              Log out
            </button>
          </sb-dropdown-menu-content>
        </sb-dropdown-menu>
      </li>
    </ul>
  `,
})
export class NavUser {
  readonly user = input.required<{
    name: string;
    email: string;
    avatar: string;
  }>();
}
