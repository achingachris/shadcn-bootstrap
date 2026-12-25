import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideBookOpen } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";

const navGroups = [
  { group: "Getting started", pages: ["Introduction", "Installation", "Quickstart"] },
  { group: "Core concepts", pages: ["Tokens", "Cascade layers", "Dark mode"] },
  { group: "API reference", pages: ["Webhooks", "Rate limits"] },
];

const headings = [
  { id: "overview", label: "Overview" },
  { id: "tokens", label: "Semantic tokens" },
  { id: "layers", label: "Cascade layers" },
  { id: "verification", label: "Verification" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// The layout classes are nav-pane and toc-link, as on the HTML page: a bare .nav would pick up Bootstrap's nav styles.
@Component({
  selector: "app-docs-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideBookOpen, SbBadge],
  host: { class: "d-contents" },
  template: `
    <div class="docs">
      <aside class="nav-pane" aria-label="Documentation navigation">
        <div class="d-flex align-items-center gap-2 pb-3 mb-4 border-bottom fw-semibold small">
          <svg lucideBookOpen [size]="15" aria-hidden="true"></svg>
          <span>Acme Docs</span>
          <span sbBadge variant="outline" class="ms-auto">v2.4</span>
        </div>
        <div class="d-flex flex-column gap-4">
          @for (section of navGroups; track section.group) {
            <div>
              <p class="fg-3 small fw-semibold mb-2 px-2" style="font-size: 0.75rem; letter-spacing: 0.02em">
                {{ section.group }}
              </p>
              <ul class="list-unstyled d-flex flex-column gap-1 mb-0">
                @for (item of section.pages; track item) {
                  @let active = page() === item;
                  <li>
                    <button
                      type="button"
                      [attr.aria-current]="active ? 'page' : null"
                      class="btn btn-text btn-sm w-100 justify-content-start px-2"
                      [style]="active ? activeStyle : null"
                      (click)="page.set(item)"
                    >
                      {{ item }}
                    </button>
                  </li>
                }
              </ul>
            </div>
          }
        </div>
      </aside>

      <main class="p-5 md:p-7 min-w-0">
        <article class="mx-auto d-flex flex-column gap-4" style="max-width: 42rem">
          <div class="d-flex align-items-center gap-2">
            <span sbBadge variant="outline">Core concepts</span>
            <span class="fg-3 small">Updated May 2026</span>
          </div>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">{{ page() }}</h1>
          <p class="fg-3 mb-0" style="font-size: 1.0625rem; line-height: 1.6">
            Every surface, border, and foreground color reads from semantic CSS variables declared once at the root so
            light and dark themes switch without per-component overrides.
          </p>

          <section id="overview" class="border-top pt-4">
            <h2 class="h4 mb-2">Overview</h2>
            <p class="mb-0" style="line-height: 1.65">
              Define colors with <code class="font-monospace">light-dark()</code> so the browser picks the right
              value from the active color scheme. Keep spacing and radius tokens outside color functions.
            </p>
          </section>

          <section id="tokens" class="border-top pt-4">
            <h2 class="h4 mb-2">Semantic tokens</h2>
            <p class="mb-0" style="line-height: 1.65">
              Use <code class="font-monospace">--background</code> and
              <code class="font-monospace">--foreground</code> for primary reading surfaces, and
              <code class="font-monospace">--muted</code> for subtle rails and secondary panels.
            </p>
          </section>

          <section id="layers" class="border-top pt-4">
            <h2 class="h4 mb-2">Cascade layers</h2>
            <p class="mb-0" style="line-height: 1.65">
              Component rules sit inside <code class="font-monospace">&#64;layer custom</code>, below utilities and
              above base resets, keeping overrides predictable.
            </p>
          </section>

          <section id="verification" class="border-top pt-4">
            <h2 class="h4 mb-2">Verification</h2>
            <p class="mb-0" style="line-height: 1.65">
              Check every page in both color modes, right-to-left direction, and 375px phone width before merging.
            </p>
          </section>
        </article>
      </main>

      <aside class="toc" aria-label="On this page">
        <p class="fg-3 small fw-semibold mb-3" style="font-size: 0.75rem; letter-spacing: 0.02em">On this page</p>
        <ul class="list-unstyled d-flex flex-column gap-2 mb-0 small">
          @for (h of headings; track h.id) {
            <li>
              <a [href]="'#' + h.id" [attr.data-active]="toc() === h.id" class="toc-link" (click)="toc.set(h.id)">
                {{ h.label }}
              </a>
            </li>
          }
        </ul>
      </aside>
    </div>
  `,
  styles: `
    @layer custom {
      .docs {
        display: grid;
        grid-template-columns: 13.5rem minmax(0, 1fr) 11.5rem;
        min-height: 100vh;
        background: var(--background);
      }

      .nav-pane {
        padding: 1.5rem 1rem;
        background: color-mix(in oklch, var(--muted) 55%, var(--background));
        border-inline-end: 1px solid var(--border);
      }

      .toc {
        padding: 1.75rem 1.25rem;
        border-inline-start: 1px solid var(--border);
      }

      .toc-link {
        display: block;
        padding-inline-start: 0.75rem;
        border-inline-start: 2px solid transparent;
        color: var(--muted-foreground);
        text-decoration: none;
      }

      .toc-link[data-active="true"] {
        border-inline-start-color: var(--foreground);
        color: var(--foreground);
        font-weight: 600;
      }

      @media (max-width: 859.98px) {
        .docs {
          grid-template-columns: 13rem minmax(0, 1fr);
        }

        .toc {
          display: none;
        }
      }

      @media (max-width: 639.98px) {
        .docs {
          grid-template-columns: 1fr;
        }

        .nav-pane {
          border-inline-end: 0;
          border-bottom: 1px solid var(--border);
        }
      }
    }
  `,
})
export class DocsPage {
  protected readonly navGroups = navGroups;
  protected readonly headings = headings;
  protected readonly activeStyle = {
    background: "var(--background)",
    "font-weight": "600",
    "box-shadow": "inset 0 0 0 1px var(--border)",
  };
  protected readonly page = signal("Tokens");
  protected readonly toc = signal("overview");
}
