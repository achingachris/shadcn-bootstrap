import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import { SbButton } from "@/components/ui/button";

const stories = [
  "How Northwind shipped a redesign in six weeks",
  "A quieter way to write release notes",
  "What we changed in billing",
  "Interview with the support team",
  "The checklist we use before a launch",
  "Notes from the Lagos offsite",
  "Why the homepage lost its carousel",
  "A short guide to workspace roles",
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-story-list",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column gap-4 p-7">
      <div>
        <h1 class="h3 mb-2">Journal</h1>
        <p class="fg-3 mb-0">Showing {{ shown() }} of {{ stories.length }}.</p>
      </div>
      <ul class="list-unstyled d-grid gap-3 mb-0" style="max-width: 36rem">
        @for (title of visible(); track title) {
          <li class="rounded-6 border p-4">
            <h2 class="h6 mb-1">{{ title }}</h2>
            <p class="fg-3 mb-0">A short note, long enough to scan and short enough to skip.</p>
          </li>
        }
      </ul>
      <div>
        <button sbButton [variant]="done() ? 'outline' : 'default'" [disabled]="done()" (click)="loadMore()">
          {{ done() ? "You're all caught up" : "Load more" }}
        </button>
      </div>
    </div>
  `,
})
export class StoryList {
  protected readonly stories = stories;
  protected readonly count = signal(3);
  protected readonly done = computed(() => this.count() >= stories.length);
  protected readonly shown = computed(() => Math.min(this.count(), stories.length));
  protected readonly visible = computed(() => stories.slice(0, this.count()));

  protected loadMore() {
    this.count.update((value) => Math.min(stories.length, value + 3));
  }
}
