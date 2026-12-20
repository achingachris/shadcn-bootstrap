import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbHoverCardImports } from "@/components/ui/hover-card";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-hover-card-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAvatarImports, SbBadge, SbButton, SbHoverCardImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 36rem">
        <p class="fg-3 small mb-2">Activity · Project</p>
        <h1 class="h3 mb-5" style="letter-spacing: -0.03em">Recent updates</h1>

        <ol class="list-unstyled border-top mb-0">
          <li class="border-bottom py-4">
            <p class="mb-1">
              <sb-hover-card [openDelay]="200" [closeDelay]="150">
                <a sbHoverCardTrigger href="#" class="fw-medium text-decoration-none">Amina Otieno</a>
                <sb-hover-card-content side="top" align="start" style="width: 18rem">
                  <div class="d-flex gap-3">
                    <sb-avatar>
                      <img sbAvatarImage src="/placeholder.svg" alt="" />
                      <sb-avatar-fallback>AO</sb-avatar-fallback>
                    </sb-avatar>
                    <div class="d-flex flex-column gap-2">
                      <div>
                        <p class="mb-0 fw-medium">Amina Otieno</p>
                        <p class="fg-3 small mb-0">Product · Nairobi</p>
                      </div>
                      <span sbBadge variant="secondary" class="align-self-start">Online</span>
                      <a sbButton size="sm" variant="outline" href="#">View profile</a>
                    </div>
                  </div>
                </sb-hover-card-content>
              </sb-hover-card>
              merged the billing export branch.
            </p>
            <p class="fg-3 small mb-0">2 hours ago</p>
          </li>
          <li class="border-bottom py-4">
            <p class="mb-1"><span class="fw-medium">Samir Rahman</span> left a comment on Invoice CSV.</p>
            <p class="fg-3 small mb-0">Yesterday</p>
          </li>
          <li class="border-bottom py-4">
            <p class="mb-1"><span class="fw-medium">Leila Kamau</span> invited three viewers.</p>
            <p class="fg-3 small mb-0">Monday</p>
          </li>
        </ol>
      </div>
    </main>
  `,
})
export class HoverCardPage {}
