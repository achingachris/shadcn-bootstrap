import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  signal,
  viewChild,
} from "@angular/core";

const posts = Array.from({ length: 18 }, (_, index) => ({
  id: index + 1,
  title: `Update ${index + 1}`,
  body: "Another note from the project. Scroll to the end of what's loaded and the next few arrive.",
}));

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-feed",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column gap-4 p-7">
      <div>
        <h1 class="h3 mb-2">Activity</h1>
        <p class="fg-3 mb-0">Scroll this page. More updates load when the end comes into view.</p>
      </div>
      <ul class="list-unstyled d-grid gap-3 mb-0" style="max-width: 36rem">
        @for (post of visible(); track post.id) {
          <li class="rounded-6 border p-4">
            <h2 class="h6 mb-1">{{ post.title }}</h2>
            <p class="fg-3 mb-0">{{ post.body }}</p>
          </li>
        }
      </ul>
      <div #sentinel aria-hidden="true"></div>
      <p class="fg-3 mb-0" aria-live="polite">
        {{ done() ? "Showing all " + posts.length + " updates." : loading() ? "Loading more…" : "Showing " + count() + " of " + posts.length + "." }}
      </p>
    </div>
  `,
})
export class Feed {
  protected readonly posts = posts;
  protected readonly count = signal(5);
  protected readonly loading = signal(false);
  protected readonly done = computed(() => this.count() >= posts.length);
  protected readonly visible = computed(() => posts.slice(0, this.count()));
  private readonly sentinel = viewChild<ElementRef<HTMLDivElement>>("sentinel");

  constructor() {
    // Browser only, after render, and again whenever the count changes: watch the sentinel until it comes into view.
    afterRenderEffect((onCleanup) => {
      const node = this.sentinel()?.nativeElement;
      // Read count so this runs again once more updates load, like React's [done, count] dependencies.
      void this.count();
      if (!node || this.done()) return;
      let cancelled = false;
      const observer = new IntersectionObserver((entries) => {
        if (cancelled || !entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        this.loading.set(true);
        window.setTimeout(() => {
          if (cancelled) return;
          this.count.update((value) => Math.min(posts.length, value + 4));
          this.loading.set(false);
        }, 400);
      });
      observer.observe(node);
      onCleanup(() => {
        cancelled = true;
        observer.disconnect();
      });
    });
  }
}
