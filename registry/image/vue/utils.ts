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
