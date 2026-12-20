import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import {
  LucideArchiveX,
  LucideCommand,
  LucideDynamicIcon,
  LucideFile,
  LucideInbox,
  LucideSend,
  LucideTrash,
} from "@lucide/angular";
import { NavUser } from "@/components/nav-user";
import { SbLabel } from "@/components/ui/label";
import { SbSidebarImports, SbSidebarProvider } from "@/components/ui/sidebar";
import { SbSwitch } from "@/components/ui/switch";

// This is sample data
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/placeholder.svg",
  },
  navMain: [
    {
      title: "Inbox",
      url: "#",
      icon: LucideInbox,
      isActive: true,
    },
    {
      title: "Drafts",
      url: "#",
      icon: LucideFile,
      isActive: false,
    },
    {
      title: "Sent",
      url: "#",
      icon: LucideSend,
      isActive: false,
    },
    {
      title: "Junk",
      url: "#",
      icon: LucideArchiveX,
      isActive: false,
    },
    {
      title: "Trash",
      url: "#",
      icon: LucideTrash,
      isActive: false,
    },
  ],
  mails: [
    {
      name: "William Smith",
      email: "williamsmith@example.com",
      subject: "Meeting Tomorrow",
      date: "09:34 AM",
      teaser:
        "Hi team, just a reminder about our meeting tomorrow at 10 AM.\nPlease come prepared with your project updates.",
    },
    {
      name: "Alice Smith",
      email: "alicesmith@example.com",
      subject: "Re: Project Update",
      date: "Yesterday",
      teaser:
        "Thanks for the update. The progress looks great so far.\nLet's schedule a call to discuss the next steps.",
    },
    {
      name: "Bob Johnson",
      email: "bobjohnson@example.com",
      subject: "Weekend Plans",
      date: "2 days ago",
      teaser:
        "Hey everyone! I'm thinking of organizing a team outing this weekend.\nWould you be interested in a hiking trip or a beach day?",
    },
    {
      name: "Emily Davis",
      email: "emilydavis@example.com",
      subject: "Re: Question about Budget",
      date: "2 days ago",
      teaser:
        "I've reviewed the budget numbers you sent over.\nCan we set up a quick call to discuss some potential adjustments?",
    },
    {
      name: "Michael Wilson",
      email: "michaelwilson@example.com",
      subject: "Important Announcement",
      date: "1 week ago",
      teaser:
        "Please join us for an all-hands meeting this Friday at 3 PM.\nWe have some exciting news to share about the company's future.",
    },
    {
      name: "Sarah Brown",
      email: "sarahbrown@example.com",
      subject: "Re: Feedback on Proposal",
      date: "1 week ago",
      teaser:
        "Thank you for sending over the proposal. I've reviewed it and have some thoughts.\nCould we schedule a meeting to discuss my feedback in detail?",
    },
    {
      name: "David Lee",
      email: "davidlee@example.com",
      subject: "New Project Idea",
      date: "1 week ago",
      teaser:
        "I've been brainstorming and came up with an interesting project concept.\nDo you have time this week to discuss its potential impact and feasibility?",
    },
    {
      name: "Olivia Wilson",
      email: "oliviawilson@example.com",
      subject: "Vacation Plans",
      date: "1 week ago",
      teaser:
        "Just a heads up that I'll be taking a two-week vacation next month.\nI'll make sure all my projects are up to date before I leave.",
    },
    {
      name: "James Martin",
      email: "jamesmartin@example.com",
      subject: "Re: Conference Registration",
      date: "1 week ago",
      teaser:
        "I've completed the registration for the upcoming tech conference.\nLet me know if you need any additional information from my end.",
    },
    {
      name: "Sophia White",
      email: "sophiawhite@example.com",
      subject: "Team Dinner",
      date: "1 week ago",
      teaser:
        "To celebrate our recent project success, I'd like to organize a team dinner.\nAre you available next Friday evening? Please let me know your preferences.",
    },
  ],
};

type NavItem = (typeof data.navMain)[number];

let nextId = 0;

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
//
// .root, .rail and .list go on the sidebars' <dialog> and <div>s through sidebarClass. <sb-sidebar>
// renders those elements, so the rules below reach them with ::ng-deep, under :host so they stay
// inside this component.
@Component({
  selector: "app-app-sidebar",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCommand, LucideDynamicIcon, NavUser, SbLabel, SbSidebarImports, SbSwitch],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar collapsible="icon" sidebarClass="root">
      <!-- This is the first sidebar -->
      <!-- We disable collapsible and adjust width to icon. -->
      <!-- This will make the sidebar appear as icons. -->
      <sb-sidebar collapsible="none" sidebarClass="rail border-end">
        <sb-sidebar-header>
          <ul sbSidebarMenu>
            <li sbSidebarMenuItem>
              <a sbSidebarMenuButton size="lg" href="#">
                <span
                  class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6"
                  style="width: 2rem; height: 2rem; color: var(--sidebar-primary-foreground); background-color: var(--sidebar-primary)"
                >
                  <svg lucideCommand [size]="16"></svg>
                </span>
                <span class="d-grid flex-grow-1 text-start fs-sm lh-sm" style="min-width: 0">
                  <span class="text-truncate fw-medium">Acme Inc</span>
                  <span class="text-truncate fs-xs">Enterprise</span>
                </span>
              </a>
            </li>
          </ul>
        </sb-sidebar-header>
        <sb-sidebar-content>
          <sb-sidebar-group>
            <sb-sidebar-group-content class="px-2 md:px-0">
              <ul sbSidebarMenu>
                @for (item of data.navMain; track item.title) {
                  <li sbSidebarMenuItem>
                    <!-- shadcn shows these tooltips even while expanded (hidden: false). The tooltip
                         input only shows while collapsed to icons, so set Bootstrap's attributes directly. -->
                    <button
                      sbSidebarMenuButton
                      class="navButton"
                      [isActive]="activeItem().title === item.title"
                      data-bs-toggle="tooltip"
                      [attr.data-bs-title]="item.title"
                      data-bs-placement="right"
                      (click)="select(item)"
                    >
                      <svg [lucideIcon]="item.icon"></svg>
                      <span>{{ item.title }}</span>
                    </button>
                  </li>
                }
              </ul>
            </sb-sidebar-group-content>
          </sb-sidebar-group>
        </sb-sidebar-content>
        <sb-sidebar-footer>
          <app-nav-user [user]="data.user" />
        </sb-sidebar-footer>
      </sb-sidebar>

      <!-- This is the second sidebar -->
      <!-- We disable collapsible and let it fill remaining space -->
      <sb-sidebar collapsible="none" sidebarClass="list d-none md:d-flex">
        <sb-sidebar-header class="border-bottom p-5" style="gap: 0.875rem">
          <div class="d-flex w-100 align-items-center justify-content-between">
            <div class="fs-md fw-medium fg-body">{{ activeItem().title }}</div>
            <!-- Our Switch is a <div class="switch"> around its input, which can't sit inside a
                 <label>: the label sits beside it, tied by id. -->
            <div class="d-flex align-items-center gap-3">
              <label sbLabel [attr.for]="unreadsId" class="mb-0 fs-sm">Unreads</label>
              <sb-switch [inputId]="unreadsId" class="shadow-none" />
            </div>
          </div>
          <input sbSidebarInput placeholder="Type to search..." />
        </sb-sidebar-header>
        <sb-sidebar-content>
          <sb-sidebar-group class="px-0">
            <sb-sidebar-group-content>
              @for (mail of mails(); track mail.email) {
                <a href="#" class="mail d-flex flex-column align-items-start gap-3 p-5 fs-sm lh-sm text-nowrap">
                  <span class="d-flex w-100 align-items-center gap-3">
                    <span>{{ mail.name }}</span>&ngsp;<span class="ms-auto fs-xs">{{ mail.date }}</span>
                  </span>
                  <span class="fw-medium">{{ mail.subject }}</span>
                  <span class="teaser fs-xs">{{ mail.teaser }}</span>
                </a>
              }
            </sb-sidebar-group-content>
          </sb-sidebar-group>
        </sb-sidebar-content>
      </sb-sidebar>
    </sb-sidebar>
  `,
  styles: `
    /* Two sidebars nested in one collapsible sidebar, like shadcn's
       overflow-hidden *:data-[sidebar=sidebar]:flex-row: the outer column lays them side by side and
       clips the second one while collapsed to icons. */
    @layer custom {
      :host ::ng-deep .root > .sidebar-inner {
        flex-direction: row;
        overflow: hidden;
      }

      /* The nested sidebars fill their own box: drop the column rules (sticky, z-index, width, margin,
         border) their .sidebar-inner gets from the sidebar CSS. As flex items they'd keep the z-index,
         which would trap the rail's user menu below the second sidebar. */
      :host ::ng-deep .root .sidebar[data-collapsible="none"] > .sidebar-inner {
        position: static;
        z-index: auto;
        width: auto;
        max-height: none;
        margin: 0;
        border: 0;
      }

      /* First sidebar: an icon rail, one pixel wider than the collapsed column (for its border). */
      :host ::ng-deep .root .rail {
        flex: none;
        width: calc(var(--sb-sidebar-width-icon) + 1px);
      }

      /* Second sidebar: the rest of the width. */
      :host ::ng-deep .root .list {
        flex: 1 1 0;
        min-width: 0;
      }

      /* shadcn's px-2.5 md:px-2 on the nav buttons. */
      @media (width < 768px) {
        :host ::ng-deep .root .navButton {
          padding-inline: 0.625rem;
        }
      }

      /* shadcn's md:h-8 md:p-0 on the rail's large buttons (the logo and the user). */
      @media (width >= 768px) {
        :host ::ng-deep .rail .sidebar-menu-button-lg {
          height: 2rem;
          padding: 0;
        }
      }

      .mail {
        color: inherit;
        text-decoration: none;
        border-block-end: 1px solid var(--border);
      }

      .mail:last-child {
        border-block-end: 0;
      }

      .mail:hover {
        color: var(--sidebar-accent-foreground);
        background-color: var(--sidebar-accent);
      }

      /* shadcn's line-clamp-2 w-[260px] whitespace-break-spaces. */
      .teaser {
        display: -webkit-box;
        width: 16.25rem;
        overflow: hidden;
        white-space: break-spaces;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        line-clamp: 2;
      }
    }
  `,
})
export class AppSidebar {
  protected readonly data = data;
  protected readonly sidebar = inject(SbSidebarProvider);
  // Note: I'm using state to show active item.
  // IRL you should use the url/router.
  protected readonly activeItem = signal(data.navMain[0]);
  protected readonly mails = signal(data.mails);
  protected readonly unreadsId = `sidebar-09-unreads-${nextId++}`;

  protected select(item: NavItem) {
    this.activeItem.set(item);
    const mail = data.mails.sort(() => Math.random() - 0.5);
    this.mails.set(mail.slice(0, Math.max(5, Math.floor(Math.random() * 10) + 1)));
    this.sidebar.open.set(true);
  }
}
