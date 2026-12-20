import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheckCircle2, LucideLoaderCircle, LucideTriangleAlert, LucideUndo2 } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbToastImports } from "@/components/ui/toast";

type ToastKind = "success" | "error" | "undo" | "pending";

type ToastItem = {
  id: string;
  kind: ToastKind;
};

let nextId = 0;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-toasts-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideCheckCircle2,
    LucideLoaderCircle,
    LucideTriangleAlert,
    LucideUndo2,
    SbButton,
    SbCardImports,
    SbCol,
    SbRow,
    SbToastImports,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 44rem">
        <p class="fg-3 small mb-2">Settings · Notifications</p>
        <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Toast playground</h1>
        <p class="fg-3 mb-6">Trigger each kind against a normal settings card backdrop.</p>

        <sb-card>
          <sb-card-header>
            <sb-card-title>Account email</sb-card-title>
            <sb-card-description>amina&#64;northwind.co · verified</sb-card-description>
          </sb-card-header>
          <sb-card-content>
            <div sbRow [gutter]="3">
              <div sbCol [span]="6" [md]="3">
                <button sbButton class="w-100" variant="outline" (click)="push('success')">Success</button>
              </div>
              <div sbCol [span]="6" [md]="3">
                <button sbButton class="w-100" variant="outline" (click)="push('error')">Error</button>
              </div>
              <div sbCol [span]="6" [md]="3">
                <button sbButton class="w-100" variant="outline" (click)="push('undo')">Undo</button>
              </div>
              <div sbCol [span]="6" [md]="3">
                <button sbButton class="w-100" variant="outline" (click)="push('pending')">Pending</button>
              </div>
            </div>
          </sb-card-content>
        </sb-card>
      </div>

      <sb-toaster position="bottom-right">
        @for (toast of toasts(); track toast.id) {
          @if (toast.kind === "success") {
            <sb-toast variant="success">
              <svg lucideCheckCircle2 aria-hidden="true"></svg>
              <sb-toast-title>Preferences saved</sb-toast-title>
              <sb-toast-description>Email digests update on the next send.</sb-toast-description>
              <button sbToastClose (click)="dismiss(toast.id)"></button>
            </sb-toast>
          } @else if (toast.kind === "error") {
            <sb-toast variant="error">
              <svg lucideTriangleAlert aria-hidden="true"></svg>
              <sb-toast-title>Could not save</sb-toast-title>
              <sb-toast-description>Check your connection and try again.</sb-toast-description>
              <button sbToastClose (click)="dismiss(toast.id)"></button>
            </sb-toast>
          } @else if (toast.kind === "undo") {
            <sb-toast>
              <svg lucideUndo2 aria-hidden="true"></svg>
              <sb-toast-title>Filter archived</sb-toast-title>
              <sb-toast-description>Removed from the default inbox view.</sb-toast-description>
              <button sbToastAction (click)="dismiss(toast.id)">Undo</button>
            </sb-toast>
          } @else {
            <sb-toast variant="info">
              <svg lucideLoaderCircle class="spinner-rotate" aria-hidden="true"></svg>
              <sb-toast-title>Publishing changes…</sb-toast-title>
              <sb-toast-description>This usually finishes in a few seconds.</sb-toast-description>
              <button sbToastClose (click)="dismiss(toast.id)"></button>
            </sb-toast>
          }
        }
      </sb-toaster>
    </main>
  `,
})
export class ToastsPage {
  protected readonly toasts = signal<ToastItem[]>([]);

  protected push(kind: ToastKind) {
    const id = `toast-${nextId++}-${kind}-${Date.now()}`;
    this.toasts.update((current) => [...current, { id, kind }]);
  }

  protected dismiss(id: string) {
    this.toasts.update((current) => current.filter((toast) => toast.id !== id));
  }
}
