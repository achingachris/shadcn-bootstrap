import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbChip } from "@/components/ui/chip";
import { SbCol, SbRow } from "@/components/ui/grid";

const divisions = [
  {
    lead: { name: "Amara Osei", initials: "AO", title: "VP Engineering", dept: "Engineering" },
    reports: [
      { name: "Tomasz Kowalski", initials: "TK", title: "Staff SRE", count: 6 },
      { name: "Claire Dubois", initials: "CD", title: "Frontend Lead", count: 8 },
    ],
  },
  {
    lead: { name: "Noah Kim", initials: "NK", title: "Head of Design", dept: "Design" },
    reports: [
      { name: "Sora Tanaka", initials: "ST", title: "Design Systems", count: 4 },
      { name: "Maya Brooks", initials: "MB", title: "Product Design", count: 5 },
    ],
  },
  {
    lead: { name: "Priya Nair", initials: "PN", title: "VP Operations", dept: "Operations" },
    reports: [
      { name: "Dev Patel", initials: "DP", title: "Finance & Billing", count: 3 },
      { name: "Lina Morales", initials: "LM", title: "Customer Success", count: 7 },
    ],
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-org-chart-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAvatarImports, SbBadge, SbChip, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 72rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Reporting structure</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Org chart</h1>
        </div>
        <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter department">
          @for (d of departments; track d) {
            <button sbChip variant="outline" [pressed]="dept() === d" (pressedChange)="dept.set(d)">{{ d }}</button>
          }
        </div>
      </header>

      <div class="d-flex justify-content-center">
        <article class="border p-4 d-flex align-items-center gap-3" style="border-radius: var(--radius); min-width: 18rem">
          <sb-avatar>
            <sb-avatar-fallback>EK</sb-avatar-fallback>
          </sb-avatar>
          <div>
            <span class="fw-semibold d-block">Elena Koster</span>
            <span class="fg-3 small">Chief Executive Officer · 36 people</span>
          </div>
        </article>
      </div>

      <div sbRow class="g-4 border-top pt-4">
        @for (division of visible(); track division.lead.name) {
          <div sbCol [lg]="visible().length === 1 ? 12 : 4">
            <section class="d-flex flex-column gap-3">
              <article class="border bg-1 p-3 d-flex align-items-center justify-content-between gap-2" style="border-radius: var(--radius)">
                <div class="d-flex align-items-center gap-3">
                  <sb-avatar>
                    <sb-avatar-fallback>{{ division.lead.initials }}</sb-avatar-fallback>
                  </sb-avatar>
                  <div>
                    <span class="fw-semibold small d-block">{{ division.lead.name }}</span>
                    <span class="fg-3 small">{{ division.lead.title }}</span>
                  </div>
                </div>
                <span sbBadge variant="outline">{{ division.lead.dept }}</span>
              </article>

              <ul
                class="list-unstyled mb-0 d-flex flex-column gap-2"
                style="border-inline-start: 1px solid var(--border); padding-inline-start: 1rem; margin-inline-start: 1rem"
              >
                @for (rep of division.reports; track rep.name) {
                  <li class="border p-3 d-flex align-items-center justify-content-between gap-2" style="border-radius: var(--radius)">
                    <div class="d-flex align-items-center gap-2">
                      <sb-avatar>
                        <sb-avatar-fallback>{{ rep.initials }}</sb-avatar-fallback>
                      </sb-avatar>
                      <div class="small">
                        <span class="fw-medium d-block">{{ rep.name }}</span>
                        <span class="fg-3">{{ rep.title }}</span>
                      </div>
                    </div>
                    <span class="fg-3 small font-monospace">{{ rep.count }}</span>
                  </li>
                }
              </ul>
            </section>
          </div>
        }
      </div>
    </main>
  `,
})
export class OrgChartPage {
  protected readonly departments = ["All", "Engineering", "Design", "Operations"];
  protected readonly dept = signal("All");
  protected readonly visible = computed(() => {
    const dept = this.dept();
    return dept === "All" ? divisions : divisions.filter((d) => d.lead.dept === dept);
  });
}
