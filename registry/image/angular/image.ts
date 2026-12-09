import { Directive, booleanAttribute, computed, input } from "@angular/core";

export function imageVariants({
  fluid = false,
  thumbnail = false,
}: {
  fluid?: boolean;
  thumbnail?: boolean;
} = {}) {
  return [fluid ? "img-fluid" : "", thumbnail ? "img-thumbnail" : ""].filter(Boolean).join(" ");
}

/** <img sbImage fluid [src]="…" [alt]="…"> or <img sbImage thumbnail …> */
@Directive({
  selector: "img[sbImage]",
  host: { "data-slot": "image", "[class]": "classes()" },
})
export class SbImage {
  readonly fluid = input(false, { transform: booleanAttribute });
  readonly thumbnail = input(false, { transform: booleanAttribute });
  protected readonly classes = computed(() => imageVariants({ fluid: this.fluid(), thumbnail: this.thumbnail() }));
}

/** <figure sbFigure>…</figure> */
@Directive({
  selector: "figure[sbFigure]",
  host: { "data-slot": "figure", class: "figure" },
})
export class SbFigure {}

/** <figcaption sbFigureCaption>…</figcaption> */
@Directive({
  selector: "figcaption[sbFigureCaption]",
  host: { "data-slot": "figure-caption", class: "figure-caption" },
})
export class SbFigureCaption {}

/** <picture sbPicture><source … /><img sbImage …></picture> */
@Directive({
  selector: "picture[sbPicture]",
  host: { "data-slot": "picture" },
})
export class SbPicture {}

export const SbImageImports = [SbImage, SbFigure, SbFigureCaption, SbPicture] as const;
