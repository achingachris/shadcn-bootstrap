import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbAlertImports } from "@/components/ui/alert";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbCol, SbRow } from "@/components/ui/grid";

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: "$29",
    blurb: "For small teams getting started.",
    features: ["5 seats", "10 GB storage", "Email support"],
  },
  {
    id: "team",
    name: "Team",
    price: "$79",
    blurb: "Collaboration tools for growing orgs.",
    features: ["25 seats", "100 GB storage", "Priority support", "SSO"],
  },
  {
    id: "business",
    name: "Business",
    price: "$199",
    blurb: "Controls and limits for larger workspaces.",
    features: ["Unlimited seats", "1 TB storage", "Dedicated CSM", "Audit log"],
  },
] as const;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-subscription-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAlertImports, SbBadge, SbButton, SbDialogImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 58rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Subscription</h1>
        <p class="fg-3 mb-0">Change your plan or cancel at the end of the billing period.</p>
      </header>

      @if (canceled()) {
        <sb-alert variant="destructive">
          <sb-alert-title>Cancellation scheduled</sb-alert-title>
          <sb-alert-description>
            Team plan stays active until Apr 1, 2026. You can resume anytime before then.
          </sb-alert-description>
        </sb-alert>
      } @else {
        <sb-alert>
          <sb-alert-title>Current plan: Team</sb-alert-title>
          <sb-alert-description>Renews Apr 1, 2026 · $79 / month · 14 of 25 seats used.</sb-alert-description>
        </sb-alert>
      }

      <div sbRow class="g-3">
        @for (item of plans; track item.id) {
          <div sbCol [span]="12" [md]="4">
            <article
              class="border h-100 p-4 d-flex flex-column gap-3"
              [class.border-2]="plan() === item.id"
              style="border-radius: var(--radius)"
            >
              <div class="d-flex align-items-start justify-content-between gap-2">
                <div>
                  <h2 class="h5 mb-1">{{ item.name }}</h2>
                  <p class="fg-3 small mb-0">{{ item.blurb }}</p>
                </div>
                @if (plan() === item.id) {
                  <span sbBadge>Current</span>
                }
              </div>
              <p class="mb-0">
                <span class="h3" style="letter-spacing: -0.03em">{{ item.price }}</span>
                <span class="fg-3 small"> / month</span>
              </p>
              <ul class="list-unstyled small mb-0 d-flex flex-column gap-1 flex-grow-1">
                @for (feature of item.features; track feature) {
                  <li>{{ feature }}</li>
                }
              </ul>
              <button
                sbButton
                type="button"
                [variant]="plan() === item.id ? 'outline' : 'default'"
                [disabled]="plan() === item.id || canceled()"
                (click)="plan.set(item.id)"
              >
                {{ plan() === item.id ? "Selected" : "Switch to " + item.name }}
              </button>
            </article>
          </div>
        }
      </div>

      <div class="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <p class="fw-medium mb-1">Cancel subscription</p>
          <p class="fg-3 small mb-0">Access continues until the period ends. Exports stay available for 30 days.</p>
        </div>
        <sb-dialog>
          <button sbButton sbDialogTrigger type="button" variant="destructive" [disabled]="canceled()">Cancel plan</button>
          <dialog sbDialogContent>
            <sb-dialog-header>
              <h2 sbDialogTitle>Cancel Team plan?</h2>
              <p sbDialogDescription>
                Your workspace keeps Team features through Apr 1, 2026. After that it moves to a read-only Starter
                view.
              </p>
            </sb-dialog-header>
            <sb-dialog-footer>
              <button sbButton sbDialogClose type="button" variant="outline">Keep plan</button>
              <button sbButton sbDialogClose type="button" variant="destructive" (click)="canceled.set(true)">
                Confirm cancellation
              </button>
            </sb-dialog-footer>
          </dialog>
        </sb-dialog>
      </div>
    </main>
  `,
})
export class SubscriptionPage {
  protected readonly plans = plans;
  protected readonly plan = signal<string>("team");
  protected readonly canceled = signal(false);
}
