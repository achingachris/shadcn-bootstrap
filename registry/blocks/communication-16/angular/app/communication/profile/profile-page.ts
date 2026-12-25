import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbSeparator } from "@/components/ui/separator";
import { SbTabsImports } from "@/components/ui/tabs";
import { SbImage } from "@/components/ui/image";

const posts = [
  "Shipped the forum thread list with tag filters.",
  "Notes from the EU region selector smoke test.",
  "Cover variants narrowed to the monochrome lockup.",
];

const about = [
  ["Role", "Product design"],
  ["Location", "Nairobi"],
  ["Joined", "March 2024"],
] as const;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-profile-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAvatarImports, SbButton, SbRow, SbCol, SbSeparator, SbTabsImports, SbImage],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 48rem">
      <section class="border overflow-hidden" style="border-radius: var(--radius)">
        <div class="cover" aria-hidden="true"></div>
        <div class="px-4 pb-4">
          <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 avatar-wrap">
            <sb-avatar style="width: 5rem; height: 5rem; border: 3px solid var(--background)">
              <sb-avatar-fallback style="font-size: 1.5rem">EV</sb-avatar-fallback>
            </sb-avatar>
            <div class="d-flex gap-2">
              <button sbButton type="button" variant="outline" size="sm">Message</button>
              <button sbButton type="button" size="sm">Follow</button>
            </div>
          </div>
          <h1 class="h3 mt-3 mb-1" style="letter-spacing: -0.03em">Elena Voss</h1>
          <p class="fg-3 mb-3">&#64;elena · Designs the quiet parts</p>
          <div sbRow class="g-3 text-center">
            <div sbCol [span]="4"><p class="h5 mb-0" style="font-variant-numeric: tabular-nums">128</p><p class="fg-3 small mb-0">Posts</p></div>
            <div sbCol [span]="4"><p class="h5 mb-0" style="font-variant-numeric: tabular-nums">2.4k</p><p class="fg-3 small mb-0">Followers</p></div>
            <div sbCol [span]="4"><p class="h5 mb-0" style="font-variant-numeric: tabular-nums">310</p><p class="fg-3 small mb-0">Following</p></div>
          </div>
        </div>
        <sb-separator />
        <div class="p-4">
          <sb-tabs value="posts">
            <sb-tabs-list>
              <button sbTabsTrigger value="posts">Posts</button>
              <button sbTabsTrigger value="about">About</button>
              <button sbTabsTrigger value="media">Media</button>
            </sb-tabs-list>
            <sb-tabs-content value="posts" class="mt-3">
              <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
                @for (p of posts; track p) {
                  <li class="border-top pt-3">{{ p }}</li>
                }
              </ul>
            </sb-tabs-content>
            <sb-tabs-content value="about" class="mt-3">
              <dl class="mb-0">
                @for (row of about; track row[0]) {
                  <div class="d-flex justify-content-between gap-3 border-top py-2">
                    <dt class="fg-3 mb-0">{{ row[0] }}</dt>
                    <dd class="mb-0 fw-medium">{{ row[1] }}</dd>
                  </div>
                }
              </dl>
            </sb-tabs-content>
            <sb-tabs-content value="media" class="mt-3">
              <div sbRow class="g-2">
                @for (n of media; track n) {
                  <div sbCol [span]="4">
                    <img
                      sbImage
                      fluid
                      src="/placeholder.svg"
                      alt=""
                      class="w-100 border"
                      style="aspect-ratio: 1; object-fit: cover; border-radius: var(--radius)"
                    />
                  </div>
                }
              </div>
            </sb-tabs-content>
          </sb-tabs>
        </div>
      </section>
    </main>
  `,
  styles: `
    @layer custom {
      .cover {
        height: 10rem;
        background: var(--foreground);
        border-radius: var(--radius) var(--radius) 0 0;
      }

      .avatar-wrap {
        margin-top: -2.5rem;
      }
    }
  `,
})
export class ProfilePage {
  protected readonly posts = posts;
  protected readonly about = about;
  protected readonly media = [1, 2, 3, 4, 5, 6];
}
