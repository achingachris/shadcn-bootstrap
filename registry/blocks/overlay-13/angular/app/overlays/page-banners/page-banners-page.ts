import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import {
  LucideCircleAlert,
  LucideCircleCheck,
  LucideDynamicIcon,
  LucideInfo,
  LucideTriangleAlert,
  LucideX,
  type LucideIcon,
} from "@lucide/angular";
import { SbAlertImports } from "@/components/ui/alert";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";

type Banner = "info" | "success" | "warning" | "error";

// Each banner's icon comes from the data, so it renders through Lucide's dynamic icon (svg[lucideIcon]).
const copy: Record<Banner, { title: string; body: string; icon: LucideIcon }> = {
  info: {
    title: "Scheduled maintenance",
    body: "Exports pause Saturday 02:00 to 04:00 UTC. Reads stay available.",
    icon: LucideInfo,
  },
  success: {
    title: "Workspace verified",
    body: "Billing email confirmed. Invoices now go to finance@northwind.co.",
    icon: LucideCircleCheck,
  },
  warning: {
    title: "Storage nearing the plan limit",
    body: "You are using 46 GB of 50 GB. Free space or upgrade before uploads fail.",
    icon: LucideTriangleAlert,
  },
  error: {
    title: "Payment failed",
    body: "We could not charge the card on file. Update payment to keep Team seats active.",
    icon: LucideCircleAlert,
  },
};

const allVisible: Record<Banner, boolean> = { info: true, success: true, warning: true, error: true };

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-page-banners-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, LucideX, SbAlertImports, SbButton, SbCol, SbRow],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100">
      <div class="d-flex flex-column gap-2 px-7 pt-4">
        @for (kind of kinds; track kind) {
          @if (visible()[kind]) {
            <sb-alert
              [variant]="kind === 'error' ? 'destructive' : 'default'"
              class="banner position-relative pe-11"
              [class]="kind"
            >
              <svg [lucideIcon]="copy[kind].icon" aria-hidden="true"></svg>
              <sb-alert-title>{{ copy[kind].title }}</sb-alert-title>
              <sb-alert-description>{{ copy[kind].body }}</sb-alert-description>
              <button
                sbButton
                type="button"
                size="icon-sm"
                variant="ghost"
                class="position-absolute top-50 end-0 translate-middle-y me-2"
                [attr.aria-label]="'Dismiss ' + copy[kind].title"
                (click)="dismiss(kind)"
              >
                <svg lucideX [size]="14" aria-hidden="true"></svg>
              </button>
            </sb-alert>
          }
        }
      </div>

      <div class="px-7 py-8">
        <div class="mx-auto" style="max-width: 56rem">
          <p class="fg-3 small mb-2">Dashboard</p>
          <h1 class="h3 mb-5" style="letter-spacing: -0.03em">Northwind overview</h1>
          <div sbRow [gutter]="4">
            @for (label of stats; track label) {
              <div sbCol [span]="12" [md]="4">
                <div class="border-top pt-3">
                  <p class="fg-3 small mb-1">{{ label }}</p>
                  <p class="h4 mb-0" style="letter-spacing: -0.03em">
                    {{ label === "Active seats" ? "38" : label === "Open invoices" ? "4" : "2h" }}
                  </p>
                </div>
              </div>
            }
          </div>
          @if (!anyVisible()) {
            <button sbButton class="mt-6" variant="outline" (click)="visible.set(allVisible)">Show banners again</button>
          }
        </div>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .banner {
        border-inline-start-width: 3px;
        border-inline-start-style: solid;
      }

      .info {
        border-inline-start-color: var(--chart-2);
      }

      .success {
        border-inline-start-color: var(--chart-1);
      }

      .warning {
        border-inline-start-color: var(--chart-4);
      }

      .error {
        border-inline-start-color: var(--destructive);
      }
    }
  `,
})
export class PageBannersPage {
  protected readonly copy = copy;
  protected readonly kinds = Object.keys(copy) as Banner[];
  protected readonly stats = ["Active seats", "Open invoices", "Avg. response"];
  protected readonly allVisible = allVisible;
  protected readonly visible = signal<Record<Banner, boolean>>(allVisible);
  protected readonly anyVisible = computed(() => Object.values(this.visible()).some(Boolean));

  protected dismiss(kind: Banner) {
    this.visible.update((current) => ({ ...current, [kind]: false }));
  }
}
