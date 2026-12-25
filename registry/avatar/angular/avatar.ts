import { Component, DestroyRef, Directive, ElementRef, afterNextRender, computed, inject, input, signal } from "@angular/core";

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
  /** Whether the avatar's image has loaded: sbAvatarImage sets it, sb-avatar-fallback reads it. */
  readonly imageLoaded = signal(false);
  protected readonly classes = computed(() => ["avatar", sizes[this.size()]].filter(Boolean).join(" "));
}

/** <img sbAvatarImage src="…" alt="…" />. Hidden if it fails to load, so the fallback shows. */
@Directive({
  selector: "img[sbAvatarImage]",
  host: {
    class: "avatar-img",
    "data-slot": "avatar-image",
    "[attr.hidden]": "failed() ? '' : null",
    "(error)": "onError()",
    "(load)": "onLoad()",
  },
})
export class SbAvatarImage {
  protected readonly failed = signal(false);
  private readonly avatar = inject(SbAvatar, { optional: true });

  constructor() {
    // Rendered on the server, the image can load or fail before hydration, while Angular isn't
    // listening for its events yet. decode() resolves for an image that has finished and loaded,
    // and rejects for one that is broken. A result that arrives after destroy is ignored.
    let destroyed = false;
    const img = inject<ElementRef<HTMLImageElement>>(ElementRef).nativeElement;
    afterNextRender(() => {
      if (!img.complete) return;
      img.decode().then(
        () => destroyed || this.onLoad(),
        () => destroyed || this.onError(),
      );
    });
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      this.avatar?.imageLoaded.set(false);
    });
  }

  protected onLoad(): void {
    this.failed.set(false);
    this.avatar?.imageLoaded.set(true);
  }

  protected onError(): void {
    this.failed.set(true);
    this.avatar?.imageLoaded.set(false);
  }
}

/** Hidden from assistive tech while the image is loaded, so screen readers read the alt text only. */
@Component({
  selector: "sb-avatar-fallback",
  host: { class: "avatar-fallback", "data-slot": "avatar-fallback", "[attr.aria-hidden]": "avatar?.imageLoaded() ? 'true' : null" },
  template: "<ng-content />",
})
export class SbAvatarFallback {
  protected readonly avatar = inject(SbAvatar, { optional: true });
}

@Component({ selector: "sb-avatar-badge", host: { class: "avatar-status", "data-slot": "avatar-badge" }, template: "<ng-content />" })
export class SbAvatarBadge {}

@Component({ selector: "sb-avatar-group", host: { class: "avatar-stack", "data-slot": "avatar-group" }, template: "<ng-content />" })
export class SbAvatarGroup {}

@Component({ selector: "sb-avatar-group-count", host: { class: "avatar-group-count", "data-slot": "avatar-group-count" }, template: "<ng-content />" })
export class SbAvatarGroupCount {}

export const SbAvatarImports = [SbAvatar, SbAvatarImage, SbAvatarFallback, SbAvatarBadge, SbAvatarGroup, SbAvatarGroupCount] as const;
