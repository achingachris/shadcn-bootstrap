import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideCheckCircle2, LucideCircleAlert } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";

const services = [
  { name: "Web Application", region: "Global", uptime: "99.99%", status: "Operational", bars: 30, issueIndex: -1 },
  { name: "REST & GraphQL API", region: "Global", uptime: "99.98%", status: "Operational", bars: 30, issueIndex: -1 },
  { name: "Webhook Delivery", region: "eu-west", uptime: "99.41%", status: "Degraded", bars: 30, issueIndex: 27 },
  { name: "SSO & Directory Sync", region: "Global", uptime: "100.00%", status: "Operational", bars: 30, issueIndex: -1 },
];

const incidents = [
  { date: "May 2, 2026", title: "Elevated webhook retries in eu-west", status: "Monitoring", note: "Added worker capacity in Frankfurt. Delivery p99 is returning below 400ms." },
  { date: "Apr 19, 2026", title: "Scheduled storage maintenance", status: "Resolved", note: "Completed within the 20-minute window with zero data loss." },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-status-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheckCircle2, LucideCircleAlert, SbBadge],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 56rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4 mb-5">
        <div>
          <p class="fg-3 small mb-1">Acme Status</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Partial degradation in eu-west</h1>
        </div>
        <span class="fg-3 small" style="font-variant-numeric: tabular-nums">Updated 12:40 UTC</span>
      </header>

      <section class="mb-6" aria-label="Service components">
        <ul class="list-unstyled mb-0">
          @for (service of services; track service.name) {
            <li class="border-bottom py-4 d-flex flex-column gap-2">
              <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div class="d-flex align-items-center gap-2">
                  @if (service.degraded) {
                    <svg lucideCircleAlert [size]="16" aria-hidden="true"></svg>
                  } @else {
                    <svg lucideCheckCircle2 [size]="16" aria-hidden="true"></svg>
                  }
                  <span class="fw-medium">{{ service.name }}</span>
                  <span class="fg-3 small">{{ service.region }}</span>
                </div>
                <div class="d-flex align-items-center gap-3">
                  <span class="fg-3 small font-monospace">{{ service.uptime }}</span>
                  <span sbBadge [variant]="service.degraded ? 'destructive' : 'outline'">{{ service.status }}</span>
                </div>
              </div>
              <div class="d-flex gap-1" role="img" [attr.aria-label]="service.name + ': ' + service.uptime + ' uptime over 30 days'">
                @for (bar of service.barIndexes; track bar) {
                  <span
                    style="flex: 1; height: 1.25rem; border-radius: 2px"
                    [style.background]="bar === service.issueIndex ? 'var(--destructive)' : 'color-mix(in oklch, var(--foreground) 22%, transparent)'"
                  ></span>
                }
              </div>
            </li>
          }
        </ul>
      </section>

      <section aria-label="Recent incidents">
        <h2 class="h4 mb-3">Recent incidents</h2>
        <div class="d-flex flex-column gap-4">
          @for (incident of incidents; track incident.title) {
            <article class="border-top pt-3">
              <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
                <span class="fg-3 small">{{ incident.date }}</span>
                <span sbBadge variant="outline">{{ incident.status }}</span>
              </div>
              <h3 class="h6 mb-1">{{ incident.title }}</h3>
              <p class="fg-3 small mb-0">{{ incident.note }}</p>
            </article>
          }
        </div>
      </section>
    </main>
  `,
})
export class StatusPage {
  protected readonly services = services.map((service) => ({
    ...service,
    degraded: service.status !== "Operational",
    barIndexes: Array.from({ length: service.bars }, (_, i) => i),
  }));
  protected readonly incidents = incidents;
}
