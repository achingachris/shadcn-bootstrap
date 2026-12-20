import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideTrophy } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbTableImports } from "@/components/ui/table";

const boards = {
  week: [
    { rank: 1, name: "Amara Osei", initials: "AO", team: "Enterprise", closed: "$84,200", deals: 6, delta: "+22%" },
    { rank: 2, name: "Priya Nair", initials: "PN", team: "Mid-market", closed: "$61,500", deals: 9, delta: "+14%" },
    { rank: 3, name: "Tomasz Kowalski", initials: "TK", team: "Enterprise", closed: "$54,000", deals: 4, delta: "+9%" },
    { rank: 4, name: "Claire Dubois", initials: "CD", team: "SMB", closed: "$38,400", deals: 11, delta: "+6%" },
    { rank: 5, name: "Noah Kim", initials: "NK", team: "Mid-market", closed: "$31,900", deals: 5, delta: "-3%" },
  ],
  quarter: [
    { rank: 1, name: "Priya Nair", initials: "PN", team: "Mid-market", closed: "$412,000", deals: 31, delta: "+28%" },
    { rank: 2, name: "Amara Osei", initials: "AO", team: "Enterprise", closed: "$388,500", deals: 19, delta: "+19%" },
    { rank: 3, name: "Claire Dubois", initials: "CD", team: "SMB", closed: "$246,800", deals: 44, delta: "+15%" },
    { rank: 4, name: "Tomasz Kowalski", initials: "TK", team: "Enterprise", closed: "$219,000", deals: 14, delta: "+8%" },
    { rank: 5, name: "Noah Kim", initials: "NK", team: "Mid-market", closed: "$194,300", deals: 22, delta: "+4%" },
  ],
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-leaderboard-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideTrophy, SbAvatarImports, SbBadge, SbButton, SbRow, SbCol, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 66rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p class="fg-3 small mb-1">Revenue team</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Leaderboard</h1>
        </div>
        <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)" role="group" aria-label="Leaderboard period">
          <button sbButton type="button" size="sm" [variant]="period() === 'week' ? 'default' : 'ghost'" (click)="period.set('week')">
            This week
          </button>
          <button sbButton type="button" size="sm" [variant]="period() === 'quarter' ? 'default' : 'ghost'" (click)="period.set('quarter')">
            This quarter
          </button>
        </div>
      </header>

      <div sbRow class="g-3">
        @for (rep of podium(); track rep.name) {
          <div sbCol [md]="4">
            <article class="border p-4 h-100 d-flex flex-column gap-3" style="border-radius: var(--radius)">
              <div class="d-flex align-items-center justify-content-between">
                <span sbBadge [variant]="rep.rank === 1 ? 'default' : 'outline'">
                  @if (rep.rank === 1) {
                    <svg lucideTrophy [size]="12" aria-hidden="true"></svg>
                  }
                  #{{ rep.rank }}
                </span>
                <span class="fg-3 small font-monospace">{{ rep.delta }}</span>
              </div>
              <div class="d-flex align-items-center gap-3">
                <sb-avatar>
                  <sb-avatar-fallback>{{ rep.initials }}</sb-avatar-fallback>
                </sb-avatar>
                <div>
                  <span class="fw-medium d-block">{{ rep.name }}</span>
                  <span class="fg-3 small">{{ rep.team }}</span>
                </div>
              </div>
              <strong class="h3 mb-0" style="letter-spacing: -0.03em; font-variant-numeric: tabular-nums">{{ rep.closed }}</strong>
            </article>
          </div>
        }
      </div>

      <div class="border" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead style="width: 3.5rem">Rank</th>
              <th sbTableHead>Representative</th>
              <th sbTableHead>Segment</th>
              <th sbTableHead class="text-end">Deals</th>
              <th sbTableHead class="text-end">Closed won</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (rep of rows(); track rep.name) {
              <tr sbTableRow>
                <td sbTableCell class="font-monospace fg-3">#{{ rep.rank }}</td>
                <td sbTableCell class="fw-medium">{{ rep.name }}</td>
                <td sbTableCell class="fg-3 small">{{ rep.team }}</td>
                <td sbTableCell class="text-end font-monospace">{{ rep.deals }}</td>
                <td sbTableCell class="text-end font-monospace fw-medium">{{ rep.closed }}</td>
              </tr>
            }
          </tbody>
        </sb-table>
      </div>
    </main>
  `,
})
export class LeaderboardPage {
  protected readonly period = signal<keyof typeof boards>("week");
  protected readonly rows = computed(() => boards[this.period()]);
  protected readonly podium = computed(() => this.rows().slice(0, 3));
}
