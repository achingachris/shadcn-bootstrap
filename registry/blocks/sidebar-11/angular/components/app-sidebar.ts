import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { LucideChevronRight, LucideFile, LucideFolder } from "@lucide/angular";

import { SbCollapsibleImports } from "@/components/ui/collapsible";
import { SbSidebarImports } from "@/components/ui/sidebar";

type TreeItem = string | TreeItem[];

// This is sample data.
const data = {
  changes: [
    { file: "README.md", state: "M" },
    { file: "api/hello/route.ts", state: "U" },
    { file: "app/layout.tsx", state: "M" },
  ],
  tree: [
    ["app", ["api", ["hello", ["route.ts"]], "page.tsx", "layout.tsx", ["blog", ["page.tsx"]]]],
    ["components", ["ui", "button.tsx", "card.tsx"], "header.tsx", "footer.tsx"],
    ["lib", ["util.ts"]],
    ["public", "favicon.ico", "vercel.svg"],
    ".eslintrc.json",
    ".gitignore",
    "next.config.js",
    "tailwind.config.js",
    "package.json",
    "README.md",
  ] as TreeItem[],
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// side, variant and collapsible go to <sb-sidebar>, as React's AppSidebar passes its props to Sidebar.
// The file tree is the #tree template, which renders itself for each folder (React's Tree function):
// a template adds no element between the list and its <li> items, as a child component would.
// shadcn renders a file's button straight into the list; here it sits in an item, so the
// list only holds <li> elements.
@Component({
  selector: "app-app-sidebar",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, LucideChevronRight, LucideFile, LucideFolder, SbCollapsibleImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar [side]="side()" [variant]="variant()" [collapsible]="collapsible()">
      <sb-sidebar-content>
        <sb-sidebar-group>
          <div sbSidebarGroupLabel>Changes</div>
          <sb-sidebar-group-content>
            <ul sbSidebarMenu>
              @for (item of data.changes; track $index) {
                <li sbSidebarMenuItem>
                  <button sbSidebarMenuButton>
                    <svg lucideFile></svg>
                    {{ item.file }}
                  </button>
                  <sb-sidebar-menu-badge>{{ item.state }}</sb-sidebar-menu-badge>
                </li>
              }
            </ul>
          </sb-sidebar-group-content>
        </sb-sidebar-group>
        <sb-sidebar-group>
          <div sbSidebarGroupLabel>Files</div>
          <sb-sidebar-group-content>
            <ul sbSidebarMenu>
              @for (item of data.tree; track $index) {
                <ng-container [ngTemplateOutlet]="tree" [ngTemplateOutletContext]="{ $implicit: item }" />
              }
            </ul>
          </sb-sidebar-group-content>
        </sb-sidebar-group>
      </sb-sidebar-content>
      <button sbSidebarRail></button>
    </sb-sidebar>

    <ng-template #tree let-item>
      @let node = split(item);
      @if (!node.items.length) {
        <li sbSidebarMenuItem>
          <button sbSidebarMenuButton [isActive]="node.name === 'button.tsx'" [class.bg-transparent]="node.name === 'button.tsx'">
            <svg lucideFile></svg>
            {{ node.name }}
          </button>
        </li>
      } @else {
        <li sbSidebarMenuItem>
          <div sbCollapsible [open]="node.name === 'components' || node.name === 'ui'">
            <button sbSidebarMenuButton sbCollapsibleTrigger>
              <svg lucideChevronRight class="collapsible-icon" style="--sb-collapsible-icon-rotate: 90deg"></svg>
              <svg lucideFolder></svg>
              {{ node.name }}
            </button>
            <div sbCollapsibleContent>
              <ul sbSidebarMenuSub>
                @for (subItem of node.items; track $index) {
                  <ng-container [ngTemplateOutlet]="tree" [ngTemplateOutletContext]="{ $implicit: subItem }" />
                }
              </ul>
            </div>
          </div>
        </li>
      }
    </ng-template>
  `,
})
export class AppSidebar {
  readonly side = input<"left" | "right">("left");
  readonly variant = input<"sidebar" | "floating" | "inset">("sidebar");
  readonly collapsible = input<"offcanvas" | "icon" | "none">("offcanvas");
  protected readonly data = data;

  protected split(item: TreeItem) {
    const [name, ...items] = (Array.isArray(item) ? item : [item]) as [string, ...TreeItem[]];
    return { name, items };
  }
}
