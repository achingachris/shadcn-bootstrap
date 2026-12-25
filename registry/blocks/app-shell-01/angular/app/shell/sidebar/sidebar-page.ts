import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import {
  LucideActivity,
  LucideDynamicIcon,
  LucideFolder,
  LucideHome,
  LucideLayers,
  LucideMenu,
  LucidePlus,
  LucideSearch,
  LucideSettings,
  LucideUsers,
} from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";

const navItems = [
  { id: "overview", label: "Overview", icon: LucideHome, count: null },
  { id: "projects", label: "Projects", icon: LucideFolder, count: 12 },
  { id: "reviews", label: "Reviews", icon: LucideLayers, count: 4 },
  { id: "activity", label: "Activity", icon: LucideActivity, count: null },
  { id: "members", label: "Members", icon: LucideUsers, count: 14 },
  { id: "settings", label: "Settings", icon: LucideSettings, count: null },
];

const rows = [
  { name: "Q3 Launch Brief", owner: "Amina Okonkwo", status: "In review", updated: "12m ago" },
  { name: "Billing Portal Refresh", owner: "Samir Rahman", status: "Approved", updated: "2h ago" },
  { name: "Guest Link Expiry", owner: "Mei Lin", status: "Draft", updated: "Yesterday" },
  { name: "API Rate Policy", owner: "Jordan Kim", status: "In review", updated: "2d ago" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// The sidebar's class is shell-sidebar, not sidebar: Angular's styles keep class names as written,
// and .sidebar is the Sidebar component's class in shadcn-bootstrap's CSS.
@Component({
  selector: "app-sidebar-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideDynamicIcon,
    LucideMenu,
    LucidePlus,
    LucideSearch,
    SbAvatarImports,
    SbBadge,
    SbButton,
    SbInput,
  ],
  host: { class: "d-contents" },
  template: `
    <div class="shell" [attr.data-collapsed]="collapsed() ? 'true' : null">
      <aside class="shell-sidebar" aria-label="Workspace navigation">
        <div class="d-flex align-items-center justify-content-between gap-2 px-3 py-3 border-bottom">
          @if (!collapsed()) {
            <span class="fw-semibold">Northwind</span>
          }
          <button
            sbButton
            type="button"
            variant="ghost"
            size="icon"
            [attr.aria-label]="collapsed() ? 'Expand sidebar' : 'Collapse sidebar'"
            (click)="collapsed.set(!collapsed())"
          >
            <svg lucideMenu [size]="16" aria-hidden="true"></svg>
          </button>
        </div>

        <nav class="p-2 flex-grow-1 d-flex flex-column gap-1">
          @for (item of navItems; track item.id) {
            <button
              type="button"
              [attr.aria-current]="active() === item.id ? 'page' : null"
              (click)="active.set(item.id)"
              class="btn btn-text w-100 justify-content-between px-2"
              [style.background]="active() === item.id ? 'var(--foreground)' : null"
              [style.color]="active() === item.id ? 'var(--background)' : null"
            >
              <span class="d-flex align-items-center gap-2 text-truncate">
                <svg [lucideIcon]="item.icon" [size]="16" aria-hidden="true"></svg>
                @if (!collapsed()) {
                  <span>{{ item.label }}</span>
                }
              </span>
              @if (!collapsed() && item.count !== null) {
                <span class="small" style="opacity: 0.72; font-variant-numeric: tabular-nums">{{ item.count }}</span>
              }
            </button>
          }
        </nav>

        <div class="p-3 border-top d-flex align-items-center gap-2">
          <sb-avatar size="sm">
            <sb-avatar-fallback>AO</sb-avatar-fallback>
          </sb-avatar>
          @if (!collapsed()) {
            <div class="min-w-0">
              <p class="mb-0 small fw-medium text-truncate">Amina Okonkwo</p>
              <p class="mb-0 fg-3 text-truncate" style="font-size: 0.75rem">Editor</p>
            </div>
          }
        </div>
      </aside>

      <div class="d-flex flex-column min-w-0 flex-grow-1">
        <header class="d-flex flex-wrap align-items-center justify-content-between gap-3 px-4 py-3 border-bottom bg-body">
          <div class="d-flex align-items-center gap-2 flex-grow-1" style="max-width: 22rem">
            <svg lucideSearch [size]="15" class="fg-3 flex-shrink-0" aria-hidden="true"></svg>
            <input sbInput aria-label="Search workspace" placeholder="Search projects, notes, people" class="border-0 shadow-none px-1" />
          </div>
          <button sbButton type="button" size="sm">
            <svg lucidePlus [size]="14" aria-hidden="true"></svg>
            New project
          </button>
        </header>

        <main class="p-5 flex-grow-1">
          <div class="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-4">
            <div>
              <p class="fg-3 small mb-1">Workspace</p>
              <h1 class="h3 mb-0 text-capitalize" style="letter-spacing: -0.03em">{{ active() }}</h1>
            </div>
            <span class="fg-3 small" style="font-variant-numeric: tabular-nums">{{ rows.length }} active briefs</span>
          </div>

          <ul class="list-unstyled mb-0">
            @for (row of rows; track row.name) {
              <li class="border-top py-3 d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                  <p class="mb-0 fw-medium">{{ row.name }}</p>
                  <p class="fg-3 small mb-0">{{ row.owner }}</p>
                </div>
                <div class="d-flex align-items-center gap-3">
                  <span sbBadge [variant]="row.status === 'Approved' ? 'default' : 'outline'">{{ row.status }}</span>
                  <span class="fg-3 small" style="font-variant-numeric: tabular-nums">{{ row.updated }}</span>
                </div>
              </li>
            }
          </ul>
        </main>
      </div>
    </div>
  `,
  styles: `
    @layer custom {
      .shell {
        display: grid;
        grid-template-columns: 15rem 1fr;
        min-height: 100vh;
        background: var(--background);
      }

      .shell[data-collapsed="true"] {
        grid-template-columns: 4rem 1fr;
      }

      .shell-sidebar {
        display: flex;
        flex-direction: column;
        background: var(--muted);
        border-inline-end: 1px solid var(--border);
      }

      @media (max-width: 767.98px) {
        .shell,
        .shell[data-collapsed="true"] {
          grid-template-columns: 1fr;
        }

        .shell-sidebar {
          border-inline-end: 0;
          border-bottom: 1px solid var(--border);
        }
      }
    }
  `,
})
export class SidebarPage {
  protected readonly navItems = navItems;
  protected readonly rows = rows;
  protected readonly active = signal("projects");
  protected readonly collapsed = signal(false);
}
