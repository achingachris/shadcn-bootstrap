import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge, type BadgeVariant } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbProgress } from "@/components/ui/progress";

const quarters = {
  Q2: [
    { title: "Cut p95 checkout latency under 180ms", owner: "AO", actual: "194 ms", target: "180 ms", progress: 82, status: "On track" },
    { title: "Migrate 100% of enterprise tenants to SSO v2", owner: "PN", actual: "41 / 50", target: "50 tenants", progress: 82, status: "On track" },
    { title: "Raise weekly active retention to 68%", owner: "NK", actual: "61.4%", target: "68.0%", progress: 58, status: "At risk" },
    { title: "Publish Vue and Angular block parity", owner: "CD", actual: "14 / 15", target: "15 blocks", progress: 93, status: "Ahead" },
  ],
  Q1: [
    { title: "Ship self-serve audit log export", owner: "TK", actual: "100%", target: "GA release", progress: 100, status: "Completed" },
    { title: "Reduce support median first reply under 2h", owner: "DP", actual: "1h 42m", target: "2h 00m", progress: 100, status: "Completed" },
  ],
};

type Quarter = keyof typeof quarters;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-goals-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAvatarImports, SbBadge, SbButton, SbProgress],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 62rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p class="fg-3 small mb-1">Company OKRs</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Goals and progress</h1>
        </div>
        <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)" role="group" aria-label="Quarter">
          @for (q of quarterKeys; track q) {
            <button sbButton type="button" size="sm" [variant]="quarter() === q ? 'default' : 'ghost'" (click)="quarter.set(q)">
              {{ q }} 2026
            </button>
          }
        </div>
      </header>

      <ul class="list-unstyled mb-0">
        @for (goal of quarters[quarter()]; track goal.title) {
          <li class="border-bottom py-4 d-flex flex-column gap-3">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
              <div class="d-flex align-items-center gap-3">
                <sb-avatar>
                  <sb-avatar-fallback>{{ goal.owner }}</sb-avatar-fallback>
                </sb-avatar>
                <div>
                  <h2 class="h6 mb-0">{{ goal.title }}</h2>
                  <span class="fg-3 small font-monospace">Actual {{ goal.actual }} · Target {{ goal.target }}</span>
                </div>
              </div>
              <div class="d-flex align-items-center gap-3">
                <span class="font-monospace small fw-medium">{{ goal.progress }}%</span>
                <span sbBadge [variant]="statusVariant(goal.status)">{{ goal.status }}</span>
              </div>
            </div>
            <sb-progress [value]="goal.progress" [attr.aria-label]="goal.title + ': ' + goal.progress + '%'" />
          </li>
        }
      </ul>
    </main>
  `,
})
export class GoalsPage {
  protected readonly quarters = quarters;
  protected readonly quarterKeys: Quarter[] = ["Q2", "Q1"];
  protected readonly quarter = signal<Quarter>("Q2");

  protected statusVariant(status: string): BadgeVariant {
    return status === "At risk" ? "destructive" : status === "Completed" ? "secondary" : "outline";
  }
}
