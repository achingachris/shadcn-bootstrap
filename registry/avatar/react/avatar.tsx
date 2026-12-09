"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const sizes = { default: "", sm: "avatar-sm", lg: "avatar-lg" } as const;

export type AvatarSize = keyof typeof sizes;

type AvatarProps = React.ComponentProps<"span"> & { size?: AvatarSize };

function Avatar({ className, size = "default", ...props }: AvatarProps) {
  return <span data-slot="avatar" data-size={size} className={cn("avatar", sizes[size], className)} {...props} />;
}

/** Sits on top of AvatarFallback; hidden if it fails to load, so the fallback shows. */
function AvatarImage({ className, onError, onLoad, ref, ...props }: React.ComponentProps<"img">) {
  const [failed, setFailed] = React.useState(false);
  const img = React.useRef<HTMLImageElement>(null);
  // Rendered on the server, the image can fail before hydration, while React isn't listening for
  // its error event yet. decode() rejects for an image that has finished and is broken.
  React.useEffect(() => {
    if (img.current?.complete) img.current.decode().catch(() => setFailed(true));
  }, []);
  return (
    <img
      ref={(node) => {
        img.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="avatar-image"
      className={cn("avatar-img", className)}
      hidden={failed || undefined}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
      onLoad={(event) => {
        setFailed(false);
        onLoad?.(event);
      }}
      {...props}
    />
  );
}

function AvatarFallback({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="avatar-fallback" className={cn("avatar-fallback", className)} {...props} />;
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="avatar-badge" className={cn("avatar-status", className)} {...props} />;
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="avatar-group" className={cn("avatar-stack", className)} {...props} />;
}

function AvatarGroupCount({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="avatar-group-count" className={cn("avatar-group-count", className)} {...props} />;
}

export { Avatar, AvatarImage, AvatarFallback, AvatarBadge, AvatarGroup, AvatarGroupCount };
