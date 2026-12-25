import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideExternalLink, LucideRepeat2 } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbImage } from "@/components/ui/image";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-posts-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideExternalLink, LucideRepeat2, SbAvatarImports, SbBadge, SbButton, SbCardImports, SbImage],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
      <header>
        <p class="fg-3 small mb-1">Gallery</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Post cards</h1>
      </header>

      <sb-card>
        <sb-card-header class="d-flex flex-row gap-3 align-items-center">
          <sb-avatar><sb-avatar-fallback>ML</sb-avatar-fallback></sb-avatar>
          <div>
            <sb-card-title class="h6 mb-0">Mei Lin</sb-card-title>
            <sb-card-description class="mb-0">Text · 20m</sb-card-description>
          </div>
        </sb-card-header>
        <sb-card-content>
          <p class="mb-0" style="line-height: 1.55">Signed off on Q3 pricing. Next up: the EU tax tooltip.</p>
        </sb-card-content>
      </sb-card>

      <sb-card>
        <sb-card-header class="d-flex flex-row gap-3 align-items-center">
          <sb-avatar><sb-avatar-fallback>EV</sb-avatar-fallback></sb-avatar>
          <div>
            <sb-card-title class="h6 mb-0">Elena Voss</sb-card-title>
            <sb-card-description class="mb-0">Image · 1h</sb-card-description>
          </div>
        </sb-card-header>
        <sb-card-content class="d-flex flex-column gap-3">
          <p class="mb-0">Cover lockup, dark mode pass.</p>
          <img
            sbImage
            fluid
            src="/placeholder.svg"
            alt="Cover design preview"
            class="w-100 border"
            style="aspect-ratio: 16/9; object-fit: cover; border-radius: var(--radius)"
          />
        </sb-card-content>
      </sb-card>

      <sb-card>
        <sb-card-header class="d-flex flex-row gap-3 align-items-center">
          <sb-avatar><sb-avatar-fallback>JP</sb-avatar-fallback></sb-avatar>
          <div>
            <sb-card-title class="h6 mb-0">Jon Park</sb-card-title>
            <sb-card-description class="mb-0">Link · 3h</sb-card-description>
          </div>
        </sb-card-header>
        <sb-card-content>
          <a href="#" class="text-decoration-none fg-body border d-block overflow-hidden" style="border-radius: var(--radius)">
            <img sbImage fluid src="/placeholder.svg" alt="" class="w-100" style="height: 7rem; object-fit: cover" />
            <div class="p-3">
              <p class="small fg-3 mb-1 d-flex align-items-center gap-1">docs.example.com <svg lucideExternalLink [size]="12" aria-hidden="true"></svg></p>
              <p class="fw-medium mb-1">Bootstrap 6 cascade layers</p>
              <p class="fg-3 small mb-0">How custom and utilities stack in alpha.2.</p>
            </div>
          </a>
        </sb-card-content>
      </sb-card>

      <sb-card>
        <sb-card-header class="pb-2">
          <p class="small fg-3 mb-0 d-flex align-items-center gap-1">
            <svg lucideRepeat2 [size]="14" aria-hidden="true"></svg> Samir Rahman reposted
          </p>
        </sb-card-header>
        <sb-card-content>
          <div class="d-flex gap-3 mb-3">
            <sb-avatar><sb-avatar-fallback>AK</sb-avatar-fallback></sb-avatar>
            <div>
              <p class="mb-0 fw-medium">Amina Kariuki <span sbBadge variant="outline" class="ms-1">Original</span></p>
              <p class="fg-3 small mb-0">Yesterday</p>
            </div>
          </div>
          <p class="mb-3" style="line-height: 1.55">Empty states should always offer a next action. Blank screens lose people.</p>
          <button sbButton type="button" size="sm" variant="outline">View thread</button>
        </sb-card-content>
      </sb-card>
    </main>
  `,
})
export class PostsPage {}
