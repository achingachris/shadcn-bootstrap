export { default as Image } from "./Image.vue";
export { default as Figure } from "./Figure.vue";
export { default as FigureCaption } from "./FigureCaption.vue";
export { default as Picture } from "./Picture.vue";

export function imageVariants({
  fluid = false,
  thumbnail = false,
  className,
}: {
  fluid?: boolean;
  thumbnail?: boolean;
  className?: string;
} = {}) {
  return [fluid && "img-fluid", thumbnail && "img-thumbnail", className].filter(Boolean).join(" ");
}
