import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucidePlus } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge, type BadgeVariant } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbProgress } from "@/components/ui/progress";

type Health = "On track" | "At risk" | "Blocked";

interface Project {
  id: string;
  name: string;
  summary: string;
  health: Health;
  progress: number;
  owner: string;
  initials: string;
  due: string;
}

const projects: Project[] = [
  {
    id: "p1",
    name: "Blocks catalog",
    summary: "Ship the remaining productivity and overlay blocks.",
    health: "On track",
    progress: 72,
    owner: "Amara Osei",
    initials: "AO",
    due: "Mar 28",
  },
  {
    id: "p2",
    name: "Theme generator",
    summary: "Polish font picker and export presets.",
    health: "At risk",
    progress: 48,
    owner: "Noah Kim",
    initials: "NK",
    due: "Apr 4",
  },
  {
    id: "p3",
    name: "Docs coverage",
    summary: "Map Bootstrap 6 alpha pages to our menus.",
    health: "On track",
    progress: 81,
    owner: "Priya Nair",
    initials: "PN",
    due: "Mar 21",
  },
  {
    id: "p4",
    name: "CLI scaffolding",
    summary: "Prototype add command for React only.",
    health: "Blocked",
    progress: 22,
    owner: "Claire Dubois",
    initials: "CD",
    due: "Apr 11",
  },
];

const healthVariant: Record<Health, BadgeVariant> = {
  "On track": "secondary",
  "At risk": "outline",
  Blocked: "destructive",
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-projects-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, SbAvatarImports, SbBadge, SbButton, SbRow, SbCol, SbProgress],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Portfolio</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Projects</h1>
        </div>
        <div class="d-flex flex-wrap gap-2">
          @for (item of filters; track item) {
            <button
              sbButton
              type="button"
              size="sm"
              [variant]="filter() === item ? 'secondary' : 'outline'"
              (click)="filter.set(item)"
            >
              {{ item }}
            </button>
          }
          <button sbButton type="button" size="sm">
            <svg lucidePlus [size]="14" aria-hidden="true"></svg>
            New project
          </button>
        </div>
      </header>

      @if (visible().length === 0) {
        <p class="fg-3 small mb-0 border p-5 text-center" style="border-radius: var(--radius)">
          No projects match this health filter.
        </p>
      } @else {
        <div sbRow class="g-3">
          @for (project of visible(); track project.id) {
            <div sbCol [md]="6">
              <article class="border p-4 h-100 d-flex flex-column gap-3" style="border-radius: var(--radius)">
                <div class="d-flex align-items-start justify-content-between gap-3">
                  <div>
                    <h2 class="h6 mb-1">{{ project.name }}</h2>
                    <p class="fg-3 small mb-0">{{ project.summary }}</p>
                  </div>
                  <span sbBadge [variant]="healthVariant[project.health]">{{ project.health }}</span>
                </div>
                <div class="d-flex flex-column gap-2">
                  <div class="d-flex justify-content-between small">
                    <span class="fg-3">Progress</span>
                    <span class="fw-medium">{{ project.progress }}%</span>
                  </div>
                  <sb-progress [value]="project.progress" [attr.aria-label]="project.name + ' progress'" />
                </div>
                <div class="d-flex align-items-center justify-content-between pt-1">
                  <div class="d-flex align-items-center gap-2">
                    <sb-avatar size="sm">
                      <sb-avatar-fallback>{{ project.initials }}</sb-avatar-fallback>
                    </sb-avatar>
                    <span class="small">{{ project.owner }}</span>
                  </div>
                  <span class="fg-3 small">Due {{ project.due }}</span>
                </div>
              </article>
            </div>
          }
        </div>
      }
    </main>
  `,
})
export class ProjectsPage {
  protected readonly filters = ["All", "On track", "At risk", "Blocked"] as const;
  protected readonly healthVariant = healthVariant;

  protected readonly filter = signal<"All" | Health>("All");
  protected readonly visible = computed(() => {
    const filter = this.filter();
    return projects.filter((p) => filter === "All" || p.health === filter);
  });
}
