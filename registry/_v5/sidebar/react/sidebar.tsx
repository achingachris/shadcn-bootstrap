"use client";

import * as React from "react";
import { connectDialog } from "@/components/ui/dialog-behavior";
import { cn } from "@/lib/utils";

// From md (768px) up the sidebar is a column that collapses (open/setOpen below); below md it
// is Bootstrap's responsive offcanvas (`.offcanvas-md`), opened by SidebarTrigger's
// `data-bs-toggle="offcanvas"` button. Bootstrap does the drawer; React only keeps the collapsed state.

// Children passed from a Server Component can arrive as a lazy reference instead of an element
// (Next.js does this in development). asChild unwraps it before merging props into it.
function resolveChild(child: React.ReactNode): React.ReactNode {
  const lazy = child as { $$typeof?: symbol; _payload?: PromiseLike<React.ReactNode> } | null;
  return lazy?.$$typeof === Symbol.for("react.lazy") && typeof lazy._payload?.then === "function"
    ? React.use(lazy._payload)
    : child;
}

type SidebarContextValue = {
  /** id of the Sidebar, the drawer the mobile trigger opens. */
  id: string;
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
  return context;
}

// asChild: render the single child element with this part's props instead of the default tag.
// A default <button> gets type="button" unless one is given, so it doesn't submit a surrounding form.
function Slot({
  as: Tag,
  asChild,
  className,
  children,
  ...props
}: { as: React.ElementType; asChild?: boolean; className?: string; children?: React.ReactNode } & Record<string, unknown>) {
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...props,
      className: cn(className, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <Tag className={className} type={Tag === "button" ? "button" : undefined} {...props}>
      {children}
    </Tag>
  );
}

const PanelLeftIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M9 3v18" />
  </svg>
);

const tooltipButton = '.sidebar-menu-button[data-bs-toggle="tooltip"]';

type SidebarProviderProps = React.ComponentProps<"div"> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function SidebarProvider({ defaultOpen = true, open: openProp, onOpenChange, className, ref, ...props }: SidebarProviderProps) {
  const id = `sidebar-${React.useId().replace(/[^\w-]/g, "")}`;
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const open = openProp ?? uncontrolled;
  const root = React.useRef<HTMLDivElement>(null);

  // Bootstrap's tooltips don't start on their own. One on the wrapper covers every menu button,
  // without a fade: Bootstrap throws when a button goes away during one.
  React.useEffect(() => {
    const el = root.current;
    let canceled = false;
    let dispose: (() => void) | undefined;
    import("bootstrap").then(({ Tooltip }) => {
      if (canceled || !el) return;
      const tooltip = new Tooltip(el, { selector: tooltipButton, animation: false });
      dispose = () => {
        for (const button of el.querySelectorAll(tooltipButton)) Tooltip.getInstance(button)?.dispose();
        tooltip.dispose();
      };
    });
    return () => {
      canceled = true;
      dispose?.();
    };
  }, []);

  const setOpen = React.useCallback(
    (value: boolean) => {
      if (openProp === undefined) setUncontrolled(value);
      onOpenChange?.(value);
    },
    [openProp, onOpenChange],
  );

  const context = React.useMemo<SidebarContextValue>(
    () => ({ id, state: open ? "expanded" : "collapsed", open, setOpen, toggleSidebar: () => setOpen(!open) }),
    [id, open, setOpen],
  );

  return (
    <SidebarContext value={context}>
      <div
        ref={(node) => {
          root.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        data-slot="sidebar-wrapper"
        className={cn("sidebar-wrapper", className)}
        {...props}
      />
    </SidebarContext>
  );
}

type SidebarProps = React.ComponentProps<"div"> & {
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
};

function Sidebar({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, ref, ...props }: SidebarProps) {
  const { id, state } = useSidebar();
  const root = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (root.current) return connectDialog(root.current);
  }, [collapsible]);

  const data = {
    "data-slot": "sidebar",
    "data-state": collapsible === "none" ? "expanded" : state,
    "data-collapsible": collapsible,
    "data-variant": variant,
    "data-side": side,
  };
  const inner = (
    <div data-slot="sidebar-inner" className="sidebar-inner">
      {children}
    </div>
  );

  if (collapsible === "none") {
    return (
      <div ref={ref} {...data} className={cn("sidebar", className)} {...props}>
        {inner}
      </div>
    );
  }

  // A <section>, so the name has a role to go with: Bootstrap only sets role="dialog" on an open drawer.
  return (
    <section
      ref={(node) => {
        root.current = node as HTMLDivElement | null;
        if (typeof ref === "function") ref(root.current);
        else if (ref) ref.current = root.current;
      }}
      {...data}
      tabIndex={-1}
      aria-label="Sidebar"
      className={cn("sidebar offcanvas-md", side === "right" ? "offcanvas-end" : "offcanvas-start", className)}
      {...props}
      id={id}
    >
      {inner}
    </section>
  );
}

/** Opens the drawer below md (Bootstrap) and collapses the column from md up (React state). */
function SidebarTrigger({ className, onClick, id: triggerId, ...props }: React.ComponentProps<"button">) {
  const { id, open, toggleSidebar } = useSidebar();
  // Both buttons get the same props (only one shows at a time), except `id`, which stays unique on the desktop one.
  return (
    <span data-slot="sidebar-trigger" className="sidebar-trigger">
      <button
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target={`#${id}`}
        aria-controls={id}
        aria-label="Toggle Sidebar"
        className={cn("btn btn-text btn-icon btn-sm sidebar-trigger-mobile", className)}
        onClick={onClick}
        {...props}
      >
        <PanelLeftIcon />
      </button>
      <button
        type="button"
        id={triggerId}
        aria-controls={id}
        aria-expanded={open}
        aria-label="Toggle Sidebar"
        className={cn("btn btn-text btn-icon btn-sm sidebar-trigger-desktop", className)}
        onClick={(event) => {
          onClick?.(event);
          toggleSidebar();
        }}
        {...props}
      >
        <PanelLeftIcon />
      </button>
    </span>
  );
}

function SidebarRail({ className, onClick, ...props }: React.ComponentProps<"button">) {
  const { id, toggleSidebar } = useSidebar();
  return (
    <button
      type="button"
      data-slot="sidebar-rail"
      aria-controls={id}
      aria-label="Toggle Sidebar"
      title="Toggle Sidebar"
      tabIndex={-1}
      className={cn("sidebar-rail", className)}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}
    />
  );
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return <main data-slot="sidebar-inset" className={cn("sidebar-inset", className)} {...props} />;
}

function SidebarInput({ className, ...props }: React.ComponentProps<"input">) {
  return <input data-slot="sidebar-input" className={cn("form-control sidebar-input", className)} {...props} />;
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-header" className={cn("sidebar-header", className)} {...props} />;
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-footer" className={cn("sidebar-footer", className)} {...props} />;
}

function SidebarSeparator({ className, ...props }: React.ComponentProps<"hr">) {
  return <hr data-slot="sidebar-separator" className={cn("sidebar-separator", className)} {...props} />;
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-content" className={cn("sidebar-content", className)} {...props} />;
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group" className={cn("sidebar-group", className)} {...props} />;
}

function SidebarGroupLabel({ className, asChild = false, ...props }: React.ComponentProps<"div"> & { asChild?: boolean }) {
  return <Slot as="div" asChild={asChild} data-slot="sidebar-group-label" className={cn("sidebar-group-label", className)} {...props} />;
}

function SidebarGroupAction({ className, asChild = false, ...props }: React.ComponentProps<"button"> & { asChild?: boolean }) {
  return <Slot as="button" asChild={asChild} data-slot="sidebar-group-action" className={cn("sidebar-group-action", className)} {...props} />;
}

function SidebarGroupContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group-content" className={cn("sidebar-group-content", className)} {...props} />;
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="sidebar-menu" className={cn("sidebar-menu", className)} {...props} />;
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="sidebar-menu-item" className={cn("sidebar-menu-item", className)} {...props} />;
}

const menuButtonSizes = { default: "", sm: "sidebar-menu-button-sm", lg: "sidebar-menu-button-lg" } as const;

function sidebarMenuButtonVariants({
  variant = "default",
  size = "default",
  className,
}: { variant?: "default" | "outline"; size?: keyof typeof menuButtonSizes; className?: string } = {}) {
  return cn("sidebar-menu-button", variant === "outline" && "sidebar-menu-button-outline", menuButtonSizes[size], className);
}

type SidebarMenuButtonProps = React.ComponentProps<"button"> & {
  asChild?: boolean;
  isActive?: boolean;
  variant?: "default" | "outline";
  size?: keyof typeof menuButtonSizes;
  /** Shown (by Bootstrap's tooltip) only while the sidebar is collapsed to icons. */
  tooltip?: string;
};

function SidebarMenuButton({ asChild = false, isActive = false, variant, size = "default", tooltip, className, ...props }: SidebarMenuButtonProps) {
  const tooltipProps = tooltip
    ? {
        "data-bs-toggle": "tooltip",
        "data-bs-title": tooltip,
        "data-bs-placement": "right",
        "data-bs-custom-class": "sidebar-tooltip",
      }
    : {};
  return (
    <Slot
      as="button"
      asChild={asChild}
      data-slot="sidebar-menu-button"
      data-size={size}
      data-active={isActive}
      aria-current={isActive ? "page" : undefined}
      className={sidebarMenuButtonVariants({ variant, size, className: cn(isActive && "active", className) })}
      {...tooltipProps}
      {...props}
    />
  );
}

function SidebarMenuAction({
  className,
  asChild = false,
  showOnHover = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean; showOnHover?: boolean }) {
  return (
    <Slot
      as="button"
      asChild={asChild}
      data-slot="sidebar-menu-action"
      className={cn("sidebar-menu-action", showOnHover && "sidebar-menu-action-hover", className)}
      {...props}
    />
  );
}

function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-menu-badge" className={cn("sidebar-menu-badge", className)} {...props} />;
}

function SidebarMenuSkeleton({ className, showIcon = false, ...props }: React.ComponentProps<"div"> & { showIcon?: boolean }) {
  // A width between 50% and 90%, stable between the server and the client.
  const id = React.useId();
  const width = `${50 + ([...id].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 41)}%`;
  return (
    <div data-slot="sidebar-menu-skeleton" className={cn("sidebar-menu-skeleton", className)} {...props}>
      {showIcon && <div data-slot="sidebar-menu-skeleton-icon" className="sidebar-menu-skeleton-icon" />}
      <div
        data-slot="sidebar-menu-skeleton-text"
        className="sidebar-menu-skeleton-text"
        style={{ "--sb-skeleton-width": width } as React.CSSProperties}
      />
    </div>
  );
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="sidebar-menu-sub" className={cn("sidebar-menu-sub", className)} {...props} />;
}

function SidebarMenuSubItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="sidebar-menu-sub-item" className={cn("sidebar-menu-sub-item", className)} {...props} />;
}

function SidebarMenuSubButton({
  asChild = false,
  size = "md",
  isActive = false,
  className,
  ...props
}: React.ComponentProps<"a"> & { asChild?: boolean; size?: "sm" | "md"; isActive?: boolean }) {
  return (
    <Slot
      as="a"
      asChild={asChild}
      data-slot="sidebar-menu-sub-button"
      data-size={size}
      data-active={isActive}
      aria-current={isActive ? "page" : undefined}
      className={cn("sidebar-menu-sub-button", size === "sm" && "sidebar-menu-sub-button-sm", isActive && "active", className)}
      {...props}
    />
  );
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  sidebarMenuButtonVariants,
  useSidebar,
};
