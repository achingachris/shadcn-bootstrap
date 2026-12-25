import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideWrench } from "@lucide/angular";
import { SbBadge, type BadgeVariant } from "@/components/ui/badge";
import { SbProgress } from "@/components/ui/progress";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-maintenance-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideWrench, SbBadge, SbProgress],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <section class="w-100 d-flex flex-column gap-5" style="max-width: 42rem">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3">
          <span class="d-inline-flex align-items-center gap-2 small fw-medium">
            <svg lucideWrench [size]="15" aria-hidden="true"></svg>
            Scheduled maintenance
          </span>
          <span sbBadge variant="outline">Window: 02:00 to 02:30 UTC</span>
        </div>

        <div>
          <h1 class="mb-3" style="font-size: clamp(2.25rem, 5vw, 3.25rem); letter-spacing: -0.045em; line-height: 0.98">
            Back in about 15 minutes.
          </h1>
          <p class="fg-3 mb-0" style="line-height: 1.6">
            We are upgrading the primary storage cluster in Frankfurt. Your projects and queued webhooks remain safe and
            will resume automatically once complete.
          </p>
        </div>

        <div class="d-flex flex-column gap-2">
          <div class="d-flex justify-content-between small">
            <span class="fw-medium">Upgrade progress</span>
            <span class="fg-3" style="font-variant-numeric: tabular-nums">65%</span>
          </div>
          <sb-progress [value]="65" aria-label="Maintenance progress" />
        </div>

        <ol class="list-unstyled mb-0">
          @for (step of steps; track step[0]) {
            <li class="border-top py-3 d-flex align-items-center justify-content-between gap-3 small">
              <div class="d-flex align-items-center gap-3">
                <span class="fg-3 font-monospace">{{ step[0] }}</span>
                <span class="fw-medium">{{ step[1] }}</span>
              </div>
              <span sbBadge [variant]="statusVariant(step[2])">{{ step[2] }}</span>
            </li>
          }
        </ol>
      </section>
    </main>
  `,
})
export class MaintenancePage {
  protected readonly steps = [
    ["01", "Read-only mode enabled", "Done"],
    ["02", "Primary database migration", "In progress"],
    ["03", "Smoke tests and traffic restore", "Queued"],
  ] as const;

  protected statusVariant(status: string): BadgeVariant {
    return status === "Done" ? "secondary" : status === "In progress" ? "default" : "outline";
  }
}
