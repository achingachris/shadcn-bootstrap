import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, signal, viewChild } from "@angular/core";
import {
  LucideArrowDown,
  LucideArrowUp,
  LucideBell,
  LucideChartLine,
  LucideCopy,
  LucideCornerUpLeft,
  LucideCornerUpRight,
  LucideDynamicIcon,
  LucideEllipsis,
  LucideFileText,
  LucideGalleryVerticalEnd,
  LucideLink,
  LucideSettings2,
  LucideStar,
  LucideTrash,
} from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbPopoverImports } from "@/components/ui/popover";
import { SbSidebarImports } from "@/components/ui/sidebar";

const data = [
  [
    { label: "Customize Page", icon: LucideSettings2 },
    { label: "Turn into wiki", icon: LucideFileText },
  ],
  [
    { label: "Copy Link", icon: LucideLink },
    { label: "Duplicate", icon: LucideCopy },
    { label: "Move to", icon: LucideCornerUpRight },
    { label: "Move to Trash", icon: LucideTrash },
  ],
  [
    { label: "Undo", icon: LucideCornerUpLeft },
    { label: "View analytics", icon: LucideChartLine },
    { label: "Version History", icon: LucideGalleryVerticalEnd },
    { label: "Show delete pages", icon: LucideTrash },
    { label: "Notifications", icon: LucideBell },
  ],
  [
    { label: "Import", icon: LucideArrowUp },
    { label: "Export", icon: LucideArrowDown },
  ],
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// The icon buttons are shadcn's h-7 w-7. <sb-sidebar> renders the .sidebar element inside its own
// (display: contents) host, so the inPopover class sits on that host and its rule reaches the
// sidebar through ::ng-deep.
@Component({
  selector: "app-nav-actions",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, LucideEllipsis, LucideStar, SbButton, SbPopoverImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex align-items-center gap-3 fs-sm">
      <div class="d-none fw-medium fg-3 md:d-inline-block">Edit Oct 08</div>
      <button sbButton variant="ghost" size="icon" style="--bs-btn-min-height: 1.75rem; height: 1.75rem">
        <svg lucideStar></svg>
        <span class="visually-hidden">Add to favorites</span>
      </button>
      <sb-popover>
        <button
          sbButton
          variant="ghost"
          size="icon"
          sbPopoverTrigger
          style="--bs-btn-min-height: 1.75rem; height: 1.75rem"
          [style.background-color]="isOpen() ? 'var(--accent)' : null"
        >
          <svg lucideEllipsis></svg>
          <span class="visually-hidden">More actions</span>
        </button>
        <sb-popover-content
          #content
          align="end"
          class="overflow-hidden rounded-6 p-0"
          style="width: 14rem"
          (toggle)="onToggle($event)"
        >
          <sb-sidebar collapsible="none" class="inPopover">
            <sb-sidebar-content>
              @for (group of data; track $index) {
                <sb-sidebar-group class="group">
                  <sb-sidebar-group-content class="gap-0">
                    <ul sbSidebarMenu>
                      @for (item of group; track $index) {
                        <li sbSidebarMenuItem>
                          <button sbSidebarMenuButton>
                            <svg [lucideIcon]="item.icon"></svg>
                            <span>{{ item.label }}</span>
                          </button>
                        </li>
                      }
                    </ul>
                  </sb-sidebar-group-content>
                </sb-sidebar-group>
              }
            </sb-sidebar-content>
          </sb-sidebar>
        </sb-popover-content>
      </sb-popover>
    </div>
  `,
  styles: `
    /* The sidebar inside the popover: shadcn's bg-transparent, and none of the page column's width
       or sticky position (the sidebar puts those on its inner element). */
    @layer custom {
      .inPopover ::ng-deep .sidebar[data-variant] > .sidebar-inner {
        position: static;
        width: auto;
        max-height: none;
        margin: 0;
        background-color: transparent;
      }

      /* shadcn's border-b last:border-none on each group. */
      .group:not(:last-child) {
        border-block-end: 1px solid var(--border);
      }
    }
  `,
})
export class NavActions {
  protected readonly data = data;
  protected readonly isOpen = signal(false);
  private readonly content = viewChild.required("content", { read: ElementRef });

  constructor() {
    // Our Popover is a native popover with no `open` input: open it once rendered, as shadcn does,
    // and follow its toggle event to highlight the trigger while it's open.
    afterNextRender(() => {
      const popover: HTMLElement = this.content().nativeElement;
      if (!popover.matches(":popover-open")) popover.showPopover();
    });
  }

  protected onToggle(event: Event) {
    this.isOpen.set((event as ToggleEvent).newState === "open");
  }
}
