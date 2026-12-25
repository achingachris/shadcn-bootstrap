"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const sizes = { default: "", sm: "avatar-sm", lg: "avatar-lg" } as const;

export type AvatarSize = keyof typeof sizes;

type AvatarProps = React.ComponentProps<"span"> & { size?: AvatarSize };

/** Whether the Avatar's image has loaded: AvatarImage sets it, AvatarFallback reads it. */
const AvatarContext = React.createContext<{ imageLoaded: boolean; setImageLoaded: (loaded: boolean) => void } | null>(null);

function Avatar({ className, size = "default", ...props }: AvatarProps) {
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const context = React.useMemo(() => ({ imageLoaded, setImageLoaded }), [imageLoaded]);
  return (
    <AvatarContext.Provider value={context}>
      <span data-slot="avatar" data-size={size} className={cn("avatar", sizes[size], className)} {...props} />
    </AvatarContext.Provider>
  );
}

/** Sits on top of AvatarFallback; hidden if it fails to load, so the fallback shows. */
function AvatarImage({ className, onError, onLoad, ref, ...props }: React.ComponentProps<"img">) {
  const [failed, setFailed] = React.useState(false);
  const setImageLoaded = React.useContext(AvatarContext)?.setImageLoaded;
  const img = React.useRef<HTMLImageElement>(null);
  // Rendered on the server, the image can load or fail before hydration, while React isn't
  // listening for its events yet. decode() resolves for an image that has finished and loaded,
  // and rejects for one that is broken. A result that arrives after unmount is ignored.
  React.useEffect(() => {
    let mounted = true;
    if (img.current?.complete) {
      img.current.decode().then(
        () => mounted && setImageLoaded?.(true),
        () => mounted && setFailed(true),
      );
    }
    return () => {
      mounted = false;
      setImageLoaded?.(false);
    };
  }, [setImageLoaded]);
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
        setImageLoaded?.(false);
        onError?.(event);
      }}
      onLoad={(event) => {
        setFailed(false);
        setImageLoaded?.(true);
        onLoad?.(event);
      }}
      {...props}
    />
  );
}

/** Hidden from assistive tech while the image is loaded, so screen readers read the alt text only. */
function AvatarFallback({ className, ...props }: React.ComponentProps<"span">) {
  const imageLoaded = React.useContext(AvatarContext)?.imageLoaded;
  return (
    <span
      data-slot="avatar-fallback"
      aria-hidden={imageLoaded || undefined}
      className={cn("avatar-fallback", className)}
      {...props}
    />
  );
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
