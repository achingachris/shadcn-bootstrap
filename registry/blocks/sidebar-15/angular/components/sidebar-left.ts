import { ChangeDetectionStrategy, Component } from "@angular/core";
import {
  LucideAudioWaveform,
  LucideBlocks,
  LucideCalendar,
  LucideCommand,
  LucideHouse,
  LucideInbox,
  LucideMessageCircleQuestionMark,
  LucideSearch,
  LucideSettings2,
  LucideSparkles,
  LucideTrash,
} from "@lucide/angular";

import { NavFavorites } from "@/components/nav-favorites";
import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavWorkspaces } from "@/components/nav-workspaces";
import { TeamSwitcher } from "@/components/team-switcher";
import { SbSidebarImports } from "@/components/ui/sidebar";

// This is sample data.
const data = {
  teams: [
    { name: "Acme Inc", logo: LucideCommand, plan: "Enterprise" },
    { name: "Acme Corp.", logo: LucideAudioWaveform, plan: "Startup" },
    { name: "Evil Corp.", logo: LucideCommand, plan: "Free" },
  ],
  navMain: [
    { title: "Search", url: "#", icon: LucideSearch },
    { title: "Ask AI", url: "#", icon: LucideSparkles },
    { title: "Home", url: "#", icon: LucideHouse, isActive: true },
    { title: "Inbox", url: "#", icon: LucideInbox, badge: "10" },
  ],
  navSecondary: [
    { title: "Calendar", url: "#", icon: LucideCalendar },
    { title: "Settings", url: "#", icon: LucideSettings2 },
    { title: "Templates", url: "#", icon: LucideBlocks },
    { title: "Trash", url: "#", icon: LucideTrash },
    { title: "Help", url: "#", icon: LucideMessageCircleQuestionMark },
  ],
  favorites: [
    { name: "Project Management & Task Tracking", url: "#", emoji: "📊" },
    { name: "Family Recipe Collection & Meal Planning", url: "#", emoji: "🍳" },
    { name: "Fitness Tracker & Workout Routines", url: "#", emoji: "💪" },
    { name: "Book Notes & Reading List", url: "#", emoji: "📚" },
    { name: "Sustainable Gardening Tips & Plant Care", url: "#", emoji: "🌱" },
    { name: "Language Learning Progress & Resources", url: "#", emoji: "🗣️" },
    { name: "Home Renovation Ideas & Budget Tracker", url: "#", emoji: "🏠" },
    { name: "Personal Finance & Investment Portfolio", url: "#", emoji: "💰" },
    { name: "Movie & TV Show Watchlist with Reviews", url: "#", emoji: "🎬" },
    { name: "Daily Habit Tracker & Goal Setting", url: "#", emoji: "✅" },
  ],
  workspaces: [
    {
      name: "Personal Life Management",
      emoji: "🏠",
      pages: [
        { name: "Daily Journal & Reflection", url: "#", emoji: "📔" },
        { name: "Health & Wellness Tracker", url: "#", emoji: "🍏" },
        { name: "Personal Growth & Learning Goals", url: "#", emoji: "🌟" },
      ],
    },
    {
      name: "Professional Development",
      emoji: "💼",
      pages: [
        { name: "Career Objectives & Milestones", url: "#", emoji: "🎯" },
        { name: "Skill Acquisition & Training Log", url: "#", emoji: "🧠" },
        { name: "Networking Contacts & Events", url: "#", emoji: "🤝" },
      ],
    },
    {
      name: "Creative Projects",
      emoji: "🎨",
      pages: [
        { name: "Writing Ideas & Story Outlines", url: "#", emoji: "✍️" },
        { name: "Art & Design Portfolio", url: "#", emoji: "🖼️" },
        { name: "Music Composition & Practice Log", url: "#", emoji: "🎵" },
      ],
    },
    {
      name: "Home Management",
      emoji: "🏡",
      pages: [
        { name: "Household Budget & Expense Tracking", url: "#", emoji: "💰" },
        { name: "Home Maintenance Schedule & Tasks", url: "#", emoji: "🔧" },
        { name: "Family Calendar & Event Planning", url: "#", emoji: "📅" },
      ],
    },
    {
      name: "Travel & Adventure",
      emoji: "🧳",
      pages: [
        { name: "Trip Planning & Itineraries", url: "#", emoji: "🗺️" },
        { name: "Travel Bucket List & Inspiration", url: "#", emoji: "🌎" },
        { name: "Travel Journal & Photo Gallery", url: "#", emoji: "📸" },
      ],
    },
  ],
};

// .root goes on the sidebar's <dialog> through sidebarClass. <sb-sidebar> renders that element, so the
// rule below reaches it with ::ng-deep, under :host so it stays inside this component.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-sidebar-left",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NavFavorites, NavMain, NavSecondary, NavWorkspaces, TeamSwitcher, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar sidebarClass="root">
      <sb-sidebar-header>
        <app-team-switcher [teams]="data.teams" />
        <app-nav-main [items]="data.navMain" />
      </sb-sidebar-header>
      <sb-sidebar-content>
        <app-nav-favorites [favorites]="data.favorites" />
        <app-nav-workspaces [workspaces]="data.workspaces" />
        <app-nav-secondary [items]="data.navSecondary" class="mt-auto" />
      </sb-sidebar-content>
      <button sbSidebarRail></button>
    </sb-sidebar>
  `,
  styles: `
    /* shadcn's border-r-0: no border between the left sidebar and the page. */
    @layer custom {
      :host ::ng-deep .root[data-variant][data-side] > .sidebar-inner {
        border-inline-end: 0;
      }
    }
  `,
})
export class SidebarLeft {
  protected readonly data = data;
}
