import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideHeart, LucideMessageCircle, LucideRepeat2 } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbGridImports } from "@/components/ui/grid";
import { SbSeparator } from "@/components/ui/separator";
import { SbTextarea } from "@/components/ui/textarea";

const seed = [
  { id: "1", name: "Mei Lin", initials: "ML", time: "12m", body: "Pricing sheet signed off. Shipping the EU tooltip next." },
  { id: "2", name: "Samir Rahman", initials: "SR", time: "1h", body: "Frankfurt cluster is live in staging. Ready for a smoke test." },
  { id: "3", name: "Jon Park", initials: "JP", time: "3h", body: "Drafted the alpha.2 rename checklist for the docs team." },
];

const trending = ["Bootstrap 6 layers", "Chart CSS patterns", "Block design brief"];

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-feed-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideHeart, LucideMessageCircle, LucideRepeat2, SbAvatarImports, SbButton, SbCardImports, SbGridImports, SbSeparator, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 64rem">
      <div sbRow [gutter]="5">
        <div sbCol [span]="12" [lg]="8" class="d-flex flex-column gap-4">
          <form class="border p-3 d-flex gap-3" style="border-radius: var(--radius)" (submit)="submit($event)">
            <sb-avatar><sb-avatar-fallback>YA</sb-avatar-fallback></sb-avatar>
            <div class="flex-grow-1 d-flex flex-column gap-2">
              <label for="feed-compose" class="visually-hidden">Compose post</label>
              <textarea
                sbTextarea
                id="feed-compose"
                rows="3"
                placeholder="Share an update"
                [value]="draft()"
                (input)="draft.set(valueOf($event))"
              ></textarea>
              <button sbButton type="submit" class="align-self-end" size="sm" [disabled]="!draft().trim()">Post</button>
            </div>
          </form>

          <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
            @for (p of posts(); track p.id) {
              <li>
                <sb-card>
                  <sb-card-header class="d-flex flex-row align-items-center gap-3 pb-2">
                    <sb-avatar><sb-avatar-fallback>{{ p.initials }}</sb-avatar-fallback></sb-avatar>
                    <div>
                      <p class="mb-0 fw-medium">{{ p.name }}</p>
                      <p class="mb-0 fg-3 small">{{ p.time }}</p>
                    </div>
                  </sb-card-header>
                  <sb-card-content>
                    <p class="mb-3" style="line-height: 1.55">{{ p.body }}</p>
                    <div class="d-flex gap-2">
                      <button sbButton type="button" size="sm" variant="ghost" aria-label="Like"><svg lucideHeart [size]="14"></svg></button>
                      <button sbButton type="button" size="sm" variant="ghost" aria-label="Reply"><svg lucideMessageCircle [size]="14"></svg></button>
                      <button sbButton type="button" size="sm" variant="ghost" aria-label="Repost"><svg lucideRepeat2 [size]="14"></svg></button>
                    </div>
                  </sb-card-content>
                </sb-card>
              </li>
            }
          </ul>
        </div>
        <div sbCol [span]="12" [lg]="4" class="side">
          <aside class="border p-3 d-flex flex-column gap-3" style="border-radius: var(--radius)" aria-label="Side column">
            <h2 class="h6 mb-0">Trending</h2>
            <sb-separator />
            <ul class="list-unstyled mb-0 d-flex flex-column gap-2">
              @for (t of trending; track t) {
                <li>
                  <a href="#" class="text-decoration-none">{{ t }}</a>
                </li>
              }
            </ul>
            <sb-separator />
            <p class="fg-3 small mb-0">Suggestions refresh every hour.</p>
          </aside>
        </div>
      </div>
    </main>
  `,
  styles: `
    /* On narrow screens the side column comes first, above the feed. */
    @layer custom {
      @media (max-width: 991.98px) {
        .side {
          order: -1;
        }
      }
    }
  `,
})
export class FeedPage {
  protected readonly trending = trending;
  protected readonly draft = signal("");
  protected readonly posts = signal([...seed]);

  protected valueOf(event: Event) {
    return (event.target as HTMLTextAreaElement).value;
  }

  protected submit(event: Event) {
    event.preventDefault();
    const body = this.draft().trim();
    if (!body) return;
    this.posts.update((prev) => [{ id: String(Date.now()), name: "You", initials: "YA", time: "now", body }, ...prev]);
    this.draft.set("");
  }
}
