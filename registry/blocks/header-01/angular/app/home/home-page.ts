import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowRight } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, SbAvatarImports, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <section class="d-flex min-vh-100 flex-column align-items-center justify-content-center gap-4 px-7 py-11 text-center">
      <span sbBadge variant="outline">Now in public beta</span>
      <h1 class="mb-0" style="font-size: clamp(2.5rem, 6vw, 4rem); letter-spacing: -0.04em; line-height: 1.05; font-weight: 600">
        Ship the quiet version of your product
      </h1>
      <p class="fg-3 mb-0" style="max-width: 34rem; font-size: 1.125rem; line-height: 1.6">
        One claim in the middle of the page, two actions, and a short line of proof under them.
      </p>
      <div class="d-flex flex-wrap justify-content-center gap-2">
        <button sbButton size="lg" class="gap-2">
          Get started
          <svg lucideArrowRight></svg>
        </button>
        <button sbButton size="lg" variant="outline">Read the docs</button>
      </div>
      <div class="d-flex align-items-center gap-3 mt-2">
        <sb-avatar-group>
          <sb-avatar size="sm"><sb-avatar-fallback>AO</sb-avatar-fallback></sb-avatar>
          <sb-avatar size="sm"><sb-avatar-fallback>JK</sb-avatar-fallback></sb-avatar>
          <sb-avatar size="sm"><sb-avatar-fallback>ML</sb-avatar-fallback></sb-avatar>
          <sb-avatar-group-count>+12</sb-avatar-group-count>
        </sb-avatar-group>
        <p class="fg-3 small mb-0">Joined this week by 18 teams</p>
      </div>
    </section>
  `,
})
export class HomePage {}
