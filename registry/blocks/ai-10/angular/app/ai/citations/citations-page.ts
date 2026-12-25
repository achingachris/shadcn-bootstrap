import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideExternalLink } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbBubbleImports } from "@/components/ui/bubble";
import { SbMessageImports } from "@/components/ui/message";
import { SbMessageScrollerImports } from "@/components/ui/message-scroller";
import { SbScrollAreaImports } from "@/components/ui/scroll-area";
import { SbSeparator } from "@/components/ui/separator";

const sources = [
  {
    id: 1,
    title: "Bootstrap 6 theming guide",
    href: "https://blog.getbootstrap.com/",
    snippet: "Cascade layers and unprefixed Sass tokens in alpha.2.",
  },
  {
    id: 2,
    title: "shadcn-bootstrap bridge notes",
    href: "#",
    snippet: "Map --primary onto --bs-primary after Bootstrap loads.",
  },
  {
    id: 3,
    title: "Release checklist",
    href: "#",
    snippet: "Verify light, dark, and rtl before tagging.",
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-citations-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideExternalLink,
    SbAvatarImports,
    SbBadge,
    SbButton,
    SbBubbleImports,
    SbMessageImports,
    SbMessageScrollerImports,
    SbScrollAreaImports,
    SbSeparator,
  ],
  host: { class: "d-contents" },
  template: `
    <div class="shell">
      <section class="d-flex flex-column min-vh-100">
        <header class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-3">
          <div>
            <p class="small fg-3 mb-0">Answer</p>
            <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Cited reply</h1>
          </div>
          <span sbBadge variant="outline">3 sources</span>
        </header>

        <sb-message-scroller class="flex-grow-1" style="min-height: 0">
          <sb-message-scroller-content class="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style="max-width: 40rem">
            <sb-message align="end">
              <sb-message-avatar>
                <sb-avatar size="sm">
                  <sb-avatar-fallback>You</sb-avatar-fallback>
                </sb-avatar>
              </sb-message-avatar>
              <sb-message-content>
                <sb-bubble align="end">
                  <sb-bubble-content>How should we wire shadcn tokens onto Bootstrap 6?</sb-bubble-content>
                </sb-bubble>
              </sb-message-content>
            </sb-message>

            <sb-message>
              <sb-message-avatar>
                <sb-avatar size="sm">
                  <sb-avatar-fallback>AI</sb-avatar-fallback>
                </sb-avatar>
              </sb-message-avatar>
              <sb-message-content>
                <sb-message-header>Assistant</sb-message-header>
                <sb-bubble variant="secondary">
                  <!-- The numbers sit right against the text before and after them, with no space. -->
                  <sb-bubble-content>
                    Keep the bridge unlayered and load it after Bootstrap<a href="#source-1" class="cite" aria-label="Source 1" (click)="active.set(1)">[1]</a>. Map shadcn color tokens onto \`--bs-*\` variables, and leave fonts out of the unlayered block<a href="#source-2" class="cite" aria-label="Source 2" (click)="active.set(2)">[2]</a>. Finish with a light, dark, and rtl pass before release<a href="#source-3" class="cite" aria-label="Source 3" (click)="active.set(3)">[3]</a>.
                  </sb-bubble-content>
                </sb-bubble>
                <sb-message-footer>
                  <span class="fg-3">AI generated · numbered citations</span>
                </sb-message-footer>
              </sb-message-content>
            </sb-message>
          </sb-message-scroller-content>
        </sb-message-scroller>
      </section>

      <aside class="sources d-flex flex-column bg-1">
        <div class="px-3 py-3">
          <h2 class="h6 mb-0">Sources</h2>
          <p class="small fg-3 mb-0">Jump from a number in the answer</p>
        </div>
        <sb-separator />
        <sb-scroll-area class="flex-grow-1" role="region" aria-label="Citation list" style="min-height: 0">
          <ol class="list-unstyled p-3 d-flex flex-column gap-3 mb-0">
            @for (source of sources; track source.id) {
              <li
                [id]="'source-' + source.id"
                class="border p-3"
                style="border-radius: var(--radius)"
                [style.outline]="active() === source.id ? '1px solid var(--foreground)' : null"
              >
                <div class="d-flex align-items-start justify-content-between gap-2 mb-2">
                  <p class="mb-0 fw-medium">
                    <span class="fg-3 me-2" style="font-variant-numeric: tabular-nums">[{{ source.id }}]</span>{{ source.title }}
                  </p>
                  <a
                    sbButton
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    [href]="source.href"
                    [attr.aria-label]="'Open ' + source.title"
                  >
                    <svg lucideExternalLink [size]="14" aria-hidden="true"></svg>
                  </a>
                </div>
                <p class="small fg-3 mb-0">{{ source.snippet }}</p>
              </li>
            }
          </ol>
        </sb-scroll-area>
      </aside>
    </div>
  `,
  styles: `
    @layer custom {
      .shell {
        min-height: 100vh;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(16rem, 20rem);
      }

      .sources {
        border-inline-start: 1px solid var(--border);
        min-height: 0;
      }

      .cite {
        font-variant-numeric: tabular-nums;
        font-size: 0.7em;
        vertical-align: super;
        margin-inline-start: 0.1em;
        text-decoration: none;
      }

      .cite:hover,
      .cite:focus-visible {
        text-decoration: underline;
      }

      @media (max-width: 991.98px) {
        .shell {
          grid-template-columns: 1fr;
        }

        .sources {
          border-inline-start: 0;
          border-top: 1px solid var(--border);
        }
      }
    }
  `,
})
export class CitationsPage {
  protected readonly sources = sources;
  protected readonly active = signal<number | null>(null);
}
