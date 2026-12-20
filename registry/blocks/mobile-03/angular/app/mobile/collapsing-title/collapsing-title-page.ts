import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideSearch } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

const inbox = [
  { id: "i1", from: "Legal", subject: "EU residency sign-off", when: "10:14" },
  { id: "i2", from: "Ops", subject: "Staging webhook rotation", when: "09:41" },
  { id: "i3", from: "Billing", subject: "Q2 usage summary draft", when: "Yesterday" },
  { id: "i4", from: "Design", subject: "Mobile shell review notes", when: "Yesterday" },
  { id: "i5", from: "Support", subject: "Escalation queue digest", when: "Mon" },
  { id: "i6", from: "Security", subject: "SSO policy reminder", when: "Mon" },
  { id: "i7", from: "Research", subject: "Interview synthesis pack", when: "Sun" },
  { id: "i8", from: "Finance", subject: "Receipt export ready", when: "Sun" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-collapsing-title-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSearch, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
      <div class="frame" aria-label="Phone preview">
        <div class="scroll" (scroll)="onScroll($event)">
          <header class="compactBar" [class.compactBarOn]="collapsed()">
            <span class="compactTitle" [class.compactTitleOn]="collapsed()">Inbox</span>
            <button sbButton type="button" size="icon-sm" variant="ghost" aria-label="Search inbox">
              <svg lucideSearch [size]="16" aria-hidden="true"></svg>
            </button>
          </header>

          <h1 class="largeTitle">Inbox</h1>
          <p class="px-3 fg-3 small mb-3">Scroll to collapse the large title into the compact bar.</p>

          <ul class="list-unstyled mb-0 px-3 pb-4">
            @for (item of inbox; track item.id; let index = $index) {
              <li class="py-3 d-flex align-items-start justify-content-between gap-3" [class.border-top]="index > 0">
                <div>
                  <div class="d-flex align-items-center gap-2 mb-1">
                    <span class="fw-medium">{{ item.from }}</span>
                    @if (index < 2) {
                      <span sbBadge variant="secondary">New</span>
                    }
                  </div>
                  <p class="mb-0 small">{{ item.subject }}</p>
                </div>
                <span class="fg-3 small flex-shrink-0">{{ item.when }}</span>
              </li>
            }
          </ul>
        </div>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .frame {
        width: 100%;
        max-width: 375px;
        height: 720px;
        margin-inline: auto;
        border: 1px solid var(--border);
        border-radius: 1.75rem;
        overflow: hidden;
        background: var(--background);
        display: flex;
        flex-direction: column;
      }

      .scroll {
        flex: 1;
        min-height: 0;
        overflow: auto;
        overscroll-behavior: contain;
      }

      .compactBar {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        padding: 0.75rem 1rem;
        border-bottom: 1px solid transparent;
        background: color-mix(in oklab, var(--background) 92%, transparent);
        backdrop-filter: blur(8px);
        transition: border-color 160ms ease, background 160ms ease;
      }

      .compactBarOn {
        border-bottom-color: var(--border);
      }

      .compactTitle {
        font-size: 1rem;
        font-weight: 600;
        letter-spacing: -0.02em;
        opacity: 0;
        transform: translateY(4px);
        transition: opacity 160ms ease, transform 160ms ease;
      }

      .compactTitleOn {
        opacity: 1;
        transform: none;
      }

      .largeTitle {
        padding: 0.25rem 1rem 1rem;
        font-size: 2rem;
        line-height: 1.1;
        letter-spacing: -0.04em;
        font-weight: 650;
      }

      @media (prefers-reduced-motion: reduce) {
        .compactBar,
        .compactTitle {
          transition: none;
        }
      }
    }
  `,
})
export class CollapsingTitlePage {
  protected readonly inbox = inbox;
  protected readonly collapsed = signal(false);

  protected onScroll(event: Event) {
    this.collapsed.set((event.currentTarget as HTMLElement).scrollTop > 48);
  }
}
