import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideLifeBuoy, LucideX } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbTextarea } from "@/components/ui/textarea";

const articles = [
  { id: "a1", title: "Reset a teammate password" },
  { id: "a2", title: "Change the billing email" },
  { id: "a3", title: "Export an audit log" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-support-widget-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideLifeBuoy, LucideX, SbButton, SbFieldImports, SbInput, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="stage">
      <div class="px-4 md:px-7 py-7 mx-auto" style="max-width: 48rem">
        <h1 class="h2 mb-2" style="letter-spacing: -0.04em">Workspace home</h1>
        <p class="fg-3 mb-0">The support widget sits over the page with articles and a short form.</p>
      </div>

      @if (open()) {
        <aside class="panel" aria-label="Support widget">
          <header class="px-3 py-3 border-bottom d-flex align-items-center justify-content-between gap-2">
            <div>
              <p class="small fw-medium mb-0">Support</p>
              <p class="fg-3 small mb-0">Articles and a message</p>
            </div>
            <button sbButton type="button" size="icon-sm" variant="ghost" aria-label="Close support" (click)="open.set(false)">
              <svg lucideX [size]="16" aria-hidden="true"></svg>
            </button>
          </header>

          <div class="px-3 pt-3 d-flex gap-2">
            <button
              sbButton
              type="button"
              size="sm"
              [variant]="tab() === 'articles' ? 'default' : 'outline'"
              [attr.aria-pressed]="tab() === 'articles'"
              (click)="tab.set('articles')"
            >
              Articles
            </button>
            <button
              sbButton
              type="button"
              size="sm"
              [variant]="tab() === 'message' ? 'default' : 'outline'"
              [attr.aria-pressed]="tab() === 'message'"
              (click)="tab.set('message')"
            >
              Message
            </button>
          </div>

          <div class="body px-3 py-3">
            @if (tab() === "articles") {
              <ul class="list-unstyled mb-0">
                @for (article of articles; track article.id; let index = $index) {
                  <li class="py-2" [class.border-top]="index > 0">
                    <a href="#article" class="small">{{ article.title }}</a>
                  </li>
                }
              </ul>
            } @else if (sent()) {
              <div>
                <p class="fw-medium mb-1">Message sent</p>
                <p class="fg-3 small mb-3">A teammate replies on weekdays within one business day.</p>
                <button sbButton type="button" size="sm" variant="outline" (click)="sent.set(false)">Write another</button>
              </div>
            } @else {
              <form class="d-flex flex-column gap-3" (submit)="$event.preventDefault(); sent.set(true)">
                <sb-field-group>
                  <sb-field>
                    <label sbFieldLabel for="support-email">Email</label>
                    <input sbInput id="support-email" type="email" required autocomplete="email" />
                  </sb-field>
                  <sb-field>
                    <label sbFieldLabel for="support-note">How can we help?</label>
                    <textarea sbTextarea id="support-note" rows="4" required></textarea>
                  </sb-field>
                </sb-field-group>
                <button sbButton type="submit" size="sm">Send message</button>
              </form>
            }
          </div>
        </aside>
      }

      <div class="launcher">
        <button
          sbButton
          type="button"
          size="lg"
          [attr.aria-expanded]="open()"
          [attr.aria-label]="open() ? 'Hide support widget' : 'Open support widget'"
          (click)="open.set(!open())"
        >
          <svg lucideLifeBuoy [size]="18" aria-hidden="true"></svg>
          Help
        </button>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .stage {
        min-height: 100vh;
        position: relative;
        background: var(--muted);
      }

      .panel {
        position: fixed;
        right: 1.25rem;
        bottom: 5rem;
        width: min(22rem, calc(100vw - 2rem));
        max-height: min(34rem, calc(100vh - 7rem));
        display: flex;
        flex-direction: column;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--background);
        box-shadow: 0 18px 48px color-mix(in oklab, var(--foreground) 12%, transparent);
        overflow: hidden;
        z-index: 3;
      }

      .launcher {
        position: fixed;
        right: 1.25rem;
        bottom: 1.25rem;
        z-index: 3;
      }

      .body {
        overflow: auto;
        flex: 1;
        min-height: 0;
      }
    }
  `,
})
export class SupportWidgetPage {
  protected readonly articles = articles;
  protected readonly open = signal(true);
  protected readonly tab = signal<"articles" | "message">("articles");
  protected readonly sent = signal(false);
}
