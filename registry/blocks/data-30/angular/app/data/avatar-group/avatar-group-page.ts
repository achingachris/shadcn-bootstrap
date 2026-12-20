import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

const members = [
  { name: "Amara Osei", initials: "AO", role: "Owner" },
  { name: "Noah Kim", initials: "NK", role: "Design" },
  { name: "Priya Nair", initials: "PN", role: "Engineering" },
  { name: "Tomasz Kowalski", initials: "TK", role: "SRE" },
  { name: "Claire Dubois", initials: "CD", role: "Frontend" },
  { name: "Dev Patel", initials: "DP", role: "Finance" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-avatar-group-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAvatarImports, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 52rem">
      <header>
        <p class="fg-3 small mb-1">Collaborators</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Avatar group</h1>
      </header>

      <section class="border p-4 d-flex flex-column gap-4" style="border-radius: var(--radius)">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <p class="fw-medium mb-1">Design Systems Working Group</p>
            <p class="fg-3 small mb-0">{{ members.length }} active reviewers with write access.</p>
          </div>
          <div class="d-flex align-items-center gap-3">
            <sb-avatar-group>
              @for (m of members.slice(0, 4); track m.initials) {
                <sb-avatar>
                  <sb-avatar-fallback>{{ m.initials }}</sb-avatar-fallback>
                </sb-avatar>
              }
              <sb-avatar-group-count>+{{ members.length - 4 }}</sb-avatar-group-count>
            </sb-avatar-group>
            <button
              sbButton
              type="button"
              size="sm"
              variant="outline"
              [attr.aria-expanded]="expanded()"
              (click)="expanded.set(!expanded())"
            >
              {{ expanded() ? "Hide roster" : "View all" }}
            </button>
          </div>
        </div>

        <div class="border-top pt-4 d-flex flex-wrap align-items-center gap-5">
          <div>
            <span class="fg-3 small d-block mb-2">Small</span>
            <sb-avatar-group>
              @for (m of members.slice(0, 3); track m.initials) {
                <sb-avatar size="sm">
                  <sb-avatar-fallback>{{ m.initials }}</sb-avatar-fallback>
                </sb-avatar>
              }
              <sb-avatar-group-count>+3</sb-avatar-group-count>
            </sb-avatar-group>
          </div>
          <div>
            <span class="fg-3 small d-block mb-2">Large</span>
            <sb-avatar-group>
              @for (m of members.slice(0, 3); track m.initials) {
                <sb-avatar size="lg">
                  <sb-avatar-fallback>{{ m.initials }}</sb-avatar-fallback>
                </sb-avatar>
              }
              <sb-avatar-group-count>+3</sb-avatar-group-count>
            </sb-avatar-group>
          </div>
        </div>

        @if (expanded()) {
          <ul class="list-unstyled mb-0 border-top pt-3 d-flex flex-column gap-2">
            @for (member of members; track member.name) {
              <li class="d-flex align-items-center justify-content-between py-1 small">
                <div class="d-flex align-items-center gap-2">
                  <sb-avatar size="sm">
                    <sb-avatar-fallback>{{ member.initials }}</sb-avatar-fallback>
                  </sb-avatar>
                  <span class="fw-medium">{{ member.name }}</span>
                </div>
                <span sbBadge variant="outline">{{ member.role }}</span>
              </li>
            }
          </ul>
        }
      </section>
    </main>
  `,
})
export class AvatarGroupPage {
  protected readonly members = members;
  protected readonly expanded = signal(false);
}
