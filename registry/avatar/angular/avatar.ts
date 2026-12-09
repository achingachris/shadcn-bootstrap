import { Component, Directive, ElementRef, afterNextRender, computed, inject, input, signal } from "@angular/core";

const sizes = { default: "", sm: "avatar-sm", lg: "avatar-lg" } as const;

export type AvatarSize = keyof typeof sizes;

/** <sb-avatar size="lg"><img sbAvatarImage src="…" alt="…" /><sb-avatar-fallback>CN</sb-avatar-fallback></sb-avatar> */
@Component({
  selector: "sb-avatar",
  host: { "data-slot": "avatar", "[attr.data-size]": "size()", "[class]": "classes()" },
  template: "<ng-content />",
})
export class SbAvatar {
  readonly size = input<AvatarSize>("default");
  protected readonly classes = computed(() => ["avatar", sizes[this.size()]].filter(Boolean).join(" "));
}

/** <img sbAvatarImage src="…" alt="…" />. Hidden if it fails to load, so the fallback shows. */
@Directive({
  selector: "img[sbAvatarImage]",
  host: {
    class: "avatar-img",
    "data-slot": "avatar-image",
    "[attr.hidden]": "failed() ? '' : null",
    "(error)": "failed.set(true)",
    "(load)": "failed.set(false)",
  },
})
export class SbAvatarImage {
  protected readonly failed = signal(false);

  constructor() {
    // Rendered on the server, the image can fail before hydration, while Angular isn't listening
    // for its error event yet. decode() rejects for an image that has finished and is broken.
    const img = inject<ElementRef<HTMLImageElement>>(ElementRef).nativeElement;
    afterNextRender(() => {
      if (img.complete) img.decode().catch(() => this.failed.set(true));
    });
  }
}

@Component({ selector: "sb-avatar-fallback", host: { class: "avatar-fallback", "data-slot": "avatar-fallback" }, template: "<ng-content />" })
export class SbAvatarFallback {}

@Component({ selector: "sb-avatar-badge", host: { class: "avatar-status", "data-slot": "avatar-badge" }, template: "<ng-content />" })
export class SbAvatarBadge {}

@Component({ selector: "sb-avatar-group", host: { class: "avatar-stack", "data-slot": "avatar-group" }, template: "<ng-content />" })
export class SbAvatarGroup {}

@Component({ selector: "sb-avatar-group-count", host: { class: "avatar-group-count", "data-slot": "avatar-group-count" }, template: "<ng-content />" })
export class SbAvatarGroupCount {}

export const SbAvatarImports = [SbAvatar, SbAvatarImage, SbAvatarFallback, SbAvatarBadge, SbAvatarGroup, SbAvatarGroupCount] as const;
