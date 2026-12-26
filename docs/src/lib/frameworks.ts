// Turns the registry's HTML examples into component usage for React and Next.js:
//   <Button variant="outline" size="sm">   (components/ui/*.tsx)
// Plain HTML projects keep the HTML as written. One HTML source per example means the
// two versions can't drift apart.

type Attr = [name: string, value: string | null];
type Node =
  | { type: "text"; value: string }
  | { type: "comment"; value: string }
  | { type: "el"; tag: string; attrs: Attr[]; children: Node[] };

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);

// ---------------------------------------------------------------------------
// Parser (for the docs' own, well-formed example markup)
// ---------------------------------------------------------------------------

const TOKEN = /<!--([\s\S]*?)-->|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)\s*(\/?)>|([^<]+)/g;
const ATTR = /([^\s=>/]+)(?:\s*=\s*("[^"]*"|'[^']*'))?/g;

/** Parent element of every parsed element (null at the top level), for ancestor checks. */
const PARENT = new WeakMap<object, El | null>();

function parse(html: string): Node[] {
  const root: Node[] = [];
  const stack: { tag: string; children: Node[]; el: El | null }[] = [{ tag: "#root", children: root, el: null }];
  const top = () => stack[stack.length - 1].children;
  for (const m of html.matchAll(TOKEN)) {
    const [, comment, closeTag, openTag, rawAttrs, selfClose, text] = m;
    if (comment !== undefined) top().push({ type: "comment", value: comment });
    else if (text !== undefined) top().push({ type: "text", value: text });
    else if (closeTag) {
      while (stack.length > 1 && stack[stack.length - 1].tag !== closeTag) stack.pop();
      if (stack.length > 1) stack.pop();
    } else if (openTag) {
      const attrs: Attr[] = [...(rawAttrs ?? "").matchAll(ATTR)].map((a) => [a[1], a[2] === undefined ? null : a[2].slice(1, -1)]);
      const el: Node = { type: "el", tag: openTag, attrs, children: [] };
      top().push(el);
      PARENT.set(el, stack[stack.length - 1].el);
      if (!VOID.has(openTag.toLowerCase()) && !selfClose) stack.push({ tag: openTag, children: el.children, el: el as El });
    }
  }
  return root;
}

// ---------------------------------------------------------------------------
// Mapping: Bootstrap 6 markup -> shadcn-style component
// ---------------------------------------------------------------------------

interface ComponentInfo {
  module: string;
}

const COMPONENTS: Record<string, ComponentInfo> = {
  Button: { module: "button" },
  Badge: { module: "badge" },
  Card: { module: "card" },
  CardHeader: { module: "card" },
  CardTitle: { module: "card" },
  CardDescription: { module: "card" },
  CardAction: { module: "card" },
  CardContent: { module: "card" },
  CardFooter: { module: "card" },
  Container: { module: "grid" },
  Row: { module: "grid" },
  Col: { module: "grid" },
  CardSubtitle: { module: "card" },
  CardText: { module: "card" },
  CardImage: { module: "card" },
  CardImageOverlay: { module: "card" },
  CardGroup: { module: "card" },
  Alert: { module: "alert" },
  AlertTitle: { module: "alert" },
  AlertDescription: { module: "alert" },
  Input: { module: "input" },
  Label: { module: "label" },
  Checkbox: { module: "checkbox" },
  Switch: { module: "switch" },
  Textarea: { module: "textarea" },
  NativeSelect: { module: "native-select" },
  NativeSelectOption: { module: "native-select" },
  NativeSelectOptGroup: { module: "native-select" },
  RadioGroup: { module: "radio-group" },
  RadioGroupItem: { module: "radio-group" },
  Slider: { module: "slider" },
  FieldSet: { module: "field" },
  FieldLegend: { module: "field" },
  FieldGroup: { module: "field" },
  Field: { module: "field" },
  FieldContent: { module: "field" },
  FieldLabel: { module: "field" },
  FieldTitle: { module: "field" },
  FieldDescription: { module: "field" },
  FieldSeparator: { module: "field" },
  FieldError: { module: "field" },
  InputGroup: { module: "input-group" },
  InputGroupAddon: { module: "input-group" },
  InputGroupButton: { module: "input-group" },
  InputGroupText: { module: "input-group" },
  InputGroupInput: { module: "input-group" },
  InputGroupTextarea: { module: "input-group" },
  Toggle: { module: "toggle" },
  ToggleGroup: { module: "toggle-group" },
  ToggleGroupItem: { module: "toggle-group" },
  ButtonGroup: { module: "button-group" },
  ButtonGroupSeparator: { module: "button-group" },
  ButtonGroupText: { module: "button-group" },
};

// Declarative rules for parts that map one class to one component (most of them).
// A rule matches an element by class (plus tag / direct parent class when given); `props`
// turns extra classes into props, `attrProps` turns attributes into string props, and `drop`
// lists attributes the component renders itself (role, aria-*, data-bs-*), so usage omits them.
interface Rule {
  comp: string;
  module: string;
  /** Class that identifies the part (omit to match by `tag` + `inside` alone). */
  cls?: string;
  /** Other classes the element must also have. */
  all?: string[];
  tag?: string;
  /** Direct parent must have this class. */
  within?: string;
  /** Some ancestor must have this class. */
  inside?: string;
  /** Extra classes the component adds itself. */
  consume?: string[];
  /** class -> [prop, value], e.g. "avatar-lg": ["size", "lg"]. */
  props?: Record<string, [string, string]>;
  /** class -> boolean prop, e.g. "active": "isActive". */
  bools?: Record<string, string>;
  /** attribute -> prop name, e.g. "data-side": "side". */
  attrProps?: Record<string, string>;
  /** attribute -> boolean prop (present and not "false"), e.g. "data-invalid": "invalid". */
  attrBools?: Record<string, string>;
  /** Attributes the component renders itself. */
  drop?: string[];
  /** The component renders the children itself (icons, hidden labels). */
  noChildren?: boolean;
  /** Tags the component doesn't render natively: the usage wraps them with asChild. */
  asChildTags?: string[];
}

const RULES: Rule[] = [
  // Breadcrumb (the class-less <nav> is matched in map())
  { comp: "BreadcrumbList", module: "breadcrumb", cls: "breadcrumb", tag: "ol" },
  { comp: "BreadcrumbItem", module: "breadcrumb", cls: "breadcrumb-item", tag: "li" },
  { comp: "BreadcrumbPage", module: "breadcrumb", cls: "breadcrumb-link", all: ["active"], drop: ["role", "aria-disabled", "aria-current"] },
  { comp: "BreadcrumbLink", module: "breadcrumb", cls: "breadcrumb-link", asChildTags: ["button", "span"] },
  { comp: "BreadcrumbSeparator", module: "breadcrumb", cls: "breadcrumb-divider", drop: ["role", "aria-hidden"] },
  { comp: "BreadcrumbEllipsis", module: "breadcrumb", cls: "breadcrumb-ellipsis", drop: ["role", "aria-hidden"], noChildren: true },
  // Pagination (page links are matched in map(): they derive props from button classes)
  { comp: "Pagination", module: "pagination", cls: "pagination-nav", tag: "nav", drop: ["role", "aria-label"] },
  { comp: "PaginationContent", module: "pagination", cls: "pagination", tag: "ul" },
  { comp: "PaginationItem", module: "pagination", cls: "page-item", tag: "li" },
  { comp: "PaginationPrevious", module: "pagination", cls: "pagination-previous", consume: ["btn", "btn-text"], drop: ["aria-label"], noChildren: true },
  { comp: "PaginationNext", module: "pagination", cls: "pagination-next", consume: ["btn", "btn-text"], drop: ["aria-label"], noChildren: true },
  { comp: "PaginationEllipsis", module: "pagination", cls: "pagination-ellipsis", drop: ["aria-hidden"], noChildren: true },
  // Table (the .table-container wrapper is matched in map(); sections carry no classes)
  { comp: "TableHeader", module: "table", tag: "thead", inside: "table" },
  { comp: "TableBody", module: "table", tag: "tbody", inside: "table" },
  { comp: "TableFooter", module: "table", tag: "tfoot", inside: "table" },
  { comp: "TableRow", module: "table", tag: "tr", inside: "table" },
  { comp: "TableHead", module: "table", tag: "th", inside: "table" },
  // DataTableEmpty before TableCell: both match <td> inside a table.
  { comp: "DataTableEmpty", module: "data-table", cls: "data-table-empty", tag: "td" },
  { comp: "TableCell", module: "table", tag: "td", inside: "table" },
  { comp: "TableCaption", module: "table", tag: "caption", inside: "table" },
  // Dialog, Alert Dialog, Sheet, Drawer parts (Alert Dialog / Sheet first: they reuse dialog / drawer classes)
  { comp: "AlertDialogHeader", module: "alert-dialog", cls: "dialog-header", inside: "alert-dialog" },
  { comp: "AlertDialogFooter", module: "alert-dialog", cls: "dialog-footer", inside: "alert-dialog" },
  { comp: "AlertDialogTitle", module: "alert-dialog", cls: "dialog-title", inside: "alert-dialog", drop: ["id"] },
  { comp: "AlertDialogDescription", module: "alert-dialog", cls: "dialog-description", inside: "alert-dialog", drop: ["id"] },
  { comp: "DialogHeader", module: "dialog", cls: "dialog-header", inside: "dialog" },
  { comp: "DialogFooter", module: "dialog", cls: "dialog-footer", inside: "dialog" },
  { comp: "DialogTitle", module: "dialog", cls: "dialog-title", inside: "dialog", drop: ["id"] },
  { comp: "DialogDescription", module: "dialog", cls: "dialog-description", inside: "dialog", drop: ["id"] },
  { comp: "SheetHeader", module: "sheet", cls: "drawer-header", inside: "sheet" },
  { comp: "SheetFooter", module: "sheet", cls: "drawer-footer", inside: "sheet" },
  { comp: "SheetTitle", module: "sheet", cls: "drawer-title", inside: "sheet", drop: ["id"] },
  { comp: "SheetDescription", module: "sheet", cls: "drawer-description", inside: "sheet", drop: ["id"] },
  { comp: "DrawerHeader", module: "drawer", cls: "drawer-header", inside: "drawer" },
  { comp: "DrawerFooter", module: "drawer", cls: "drawer-footer", inside: "drawer" },
  { comp: "DrawerTitle", module: "drawer", cls: "drawer-title", inside: "drawer", drop: ["id"] },
  { comp: "DrawerDescription", module: "drawer", cls: "drawer-description", inside: "drawer", drop: ["id"] },
  { comp: "AlertDialogMedia", module: "alert-dialog", cls: "alert-dialog-media", inside: "alert-dialog" },
  // Avatar
  { comp: "Avatar", module: "avatar", cls: "avatar", props: { "avatar-sm": ["size", "sm"], "avatar-lg": ["size", "lg"] } },
  { comp: "AvatarImage", module: "avatar", cls: "avatar-img", tag: "img" },
  { comp: "AvatarFallback", module: "avatar", cls: "avatar-fallback", drop: ["aria-hidden"] },
  { comp: "AvatarBadge", module: "avatar", cls: "avatar-status" },
  { comp: "AvatarGroup", module: "avatar", cls: "avatar-stack" },
  { comp: "AvatarGroupCount", module: "avatar", cls: "avatar-group-count" },
  // Kbd
  { comp: "Kbd", module: "kbd", cls: "kbd", tag: "kbd" },
  { comp: "KbdGroup", module: "kbd", cls: "kbd-group", tag: "kbd" },
  // Skeleton
  { comp: "Skeleton", module: "skeleton", cls: "skeleton" },
  // Spinner: the icon is built in.
  { comp: "Spinner", module: "spinner", cls: "spinner", tag: "svg", consume: ["spinner-rotate"], noChildren: true,
    drop: ["xmlns", "viewBox", "fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "role", "aria-label", "aria-hidden"] },
  // Item
  { comp: "Item", module: "item", cls: "item", asChildTags: ["a"], drop: ["role"],
    props: { "item-outline": ["variant", "outline"], "item-muted": ["variant", "muted"], "item-sm": ["size", "sm"] } },
  { comp: "ItemGroup", module: "item", cls: "item-group", drop: ["role"] },
  { comp: "ItemSeparator", module: "item", cls: "item-separator", tag: "hr", drop: ["aria-hidden"] },
  { comp: "ItemMedia", module: "item", cls: "item-media", props: { "item-media-icon": ["variant", "icon"], "item-media-image": ["variant", "image"] } },
  { comp: "ItemContent", module: "item", cls: "item-content" },
  { comp: "ItemTitle", module: "item", cls: "item-title" },
  { comp: "ItemDescription", module: "item", cls: "item-description", tag: "p" },
  { comp: "ItemActions", module: "item", cls: "item-actions" },
  { comp: "ItemHeader", module: "item", cls: "item-header" },
  { comp: "ItemFooter", module: "item", cls: "item-footer" },
  // Empty
  { comp: "Empty", module: "empty", cls: "empty" },
  { comp: "EmptyHeader", module: "empty", cls: "empty-header" },
  { comp: "EmptyMedia", module: "empty", cls: "empty-media", props: { "empty-media-icon": ["variant", "icon"] } },
  { comp: "EmptyTitle", module: "empty", cls: "empty-title" },
  { comp: "EmptyDescription", module: "empty", cls: "empty-description" },
  { comp: "EmptyContent", module: "empty", cls: "empty-content" },
  // Footer
  { comp: "Footer", module: "footer", cls: "footer", tag: "footer" },
  { comp: "FooterContent", module: "footer", cls: "footer-content" },
  { comp: "FooterBrand", module: "footer", cls: "footer-brand" },
  { comp: "FooterDescription", module: "footer", cls: "footer-description", tag: "p" },
  { comp: "FooterNav", module: "footer", cls: "footer-nav", tag: "nav", drop: ["aria-label"] },
  { comp: "FooterGroup", module: "footer", cls: "footer-group" },
  { comp: "FooterGroupLabel", module: "footer", cls: "footer-group-label" },
  { comp: "FooterList", module: "footer", cls: "footer-list", tag: "ul" },
  { comp: "FooterLink", module: "footer", cls: "footer-link", tag: "a" },
  { comp: "FooterBottom", module: "footer", cls: "footer-bottom" },
  { comp: "FooterCopyright", module: "footer", cls: "footer-copyright", tag: "p" },
  // Message Scroller before Scroll Area: roots often also carry .scroll-area.
  { comp: "MessageScroller", module: "message-scroller", cls: "message-scroller", consume: ["scroll-area"], drop: ["role", "aria-label", "tabindex"] },
  { comp: "MessageScrollerContent", module: "message-scroller", cls: "message-scroller-content", drop: ["role", "aria-relevant"] },
  // Scroll Area (focusable by default)
  { comp: "ScrollArea", module: "scroll-area", cls: "scroll-area", drop: ["tabindex"] },
  { comp: "ScrollBar", module: "scroll-area", cls: "scroll-area-scrollbar", attrProps: { "data-orientation": "orientation" }, noChildren: true },
  // Code Block (the content <pre>, lines' container and copy button are matched in map())
  { comp: "CodeBlock", module: "code-block", cls: "code-block", props: { "code-block-destructive": ["variant", "destructive"], "code-block-sm": ["size", "sm"] } },
  { comp: "CodeBlockHeader", module: "code-block", cls: "code-block-header" },
  { comp: "CodeBlockTitle", module: "code-block", cls: "code-block-title" },
  { comp: "CodeBlockActions", module: "code-block", cls: "code-block-actions" },
  { comp: "CodeBlockFooter", module: "code-block", cls: "code-block-footer" },
  { comp: "CodeBlockLine", module: "code-block", cls: "code-block-line", tag: "span", props: { "code-block-line-highlighted": ["variant", "highlighted"], "code-block-line-added": ["variant", "added"], "code-block-line-removed": ["variant", "removed"] } },
  // Typography (plain elements inside .prose stay plain)
  { comp: "Typography", module: "typography", cls: "prose", asChildTags: ["article", "section"] },
  { comp: "TypographyLead", module: "typography", cls: "lead", tag: "p" },
  { comp: "TypographyLarge", module: "typography", cls: "text-large", tag: "div" },
  { comp: "TypographySmall", module: "typography", cls: "text-small", tag: "small" },
  { comp: "TypographyMuted", module: "typography", cls: "text-muted", tag: "p" },
  // Direction
  { comp: "DirectionProvider", module: "direction", cls: "direction", attrProps: { dir: "dir" } },
  // Accordion (root, items and triggers are matched in map(): values and open state are generated)
  { comp: "AccordionContent", module: "accordion", cls: "accordion-body" },
  // Collapsible (the root is matched in map(); the trigger composes with Button)
  { comp: "CollapsibleContent", module: "collapsible", cls: "collapse", inside: "collapsible", consume: ["show"], drop: ["id"] },
  // Carousel (the root is matched in map(): its options come from data attributes)
  { comp: "CarouselContent", module: "carousel", cls: "carousel-inner", drop: ["tabindex", "role", "aria-label"] },
  { comp: "CarouselItem", module: "carousel", cls: "carousel-item", consume: ["active"], drop: ["role", "aria-roledescription"] },
  { comp: "CarouselPrevious", module: "carousel", cls: "carousel-previous", tag: "button", noChildren: true,
    consume: ["btn", "btn-outline", "btn-icon", "btn-sm"], drop: ["type", "data-bs-target", "data-bs-slide", "disabled"] },
  { comp: "CarouselNext", module: "carousel", cls: "carousel-next", tag: "button", noChildren: true,
    consume: ["btn", "btn-outline", "btn-icon", "btn-sm"], drop: ["type", "data-bs-target", "data-bs-slide", "disabled"] },
  { comp: "CarouselPlayPause", module: "carousel", cls: "carousel-play-pause", tag: "button", noChildren: true,
    consume: ["btn", "btn-outline", "btn-icon", "btn-sm", "carousel-control-play-pause", "paused"], drop: ["type", "data-bs-target", "data-bs-play-label", "data-bs-pause-label", "aria-label"] },
  // Nav Overflow (before Navbar: a nav overflow can sit in a navbar; the root is matched in map())
  { comp: "NavOverflowItem", module: "nav-overflow", cls: "nav-item", tag: "li", inside: "nav-overflow", bools: { "nav-overflow-keep": "keep" } },
  { comp: "NavOverflowLink", module: "nav-overflow", cls: "nav-link", tag: "a", inside: "nav-overflow", bools: { active: "active" }, drop: ["aria-current"] },
  // Navbar (the root, toggle and drawer are matched in map())
  { comp: "NavbarBrand", module: "navbar", cls: "navbar-brand", tag: "a" },
  { comp: "NavbarNav", module: "navbar", cls: "navbar-nav", tag: "ul", consume: ["nav"] },
  { comp: "NavbarItem", module: "navbar", cls: "nav-item", tag: "li", within: "navbar-nav" },
  { comp: "NavbarLink", module: "navbar", cls: "nav-link", tag: "a", inside: "navbar-nav", bools: { active: "active" }, drop: ["aria-current"] },
  { comp: "NavbarActions", module: "navbar", cls: "navbar-actions" },
  // Scrollspy (the root and links are matched in map())
  { comp: "ScrollspyTitle", module: "scrollspy", cls: "scrollspy-title", tag: "p" },
  // Navigation Menu (the trigger and links are matched in map())
  { comp: "NavigationMenu", module: "navigation-menu", cls: "navigation-menu", tag: "nav" },
  { comp: "NavigationMenuList", module: "navigation-menu", cls: "navigation-menu-list", tag: "ul", consume: ["nav"] },
  { comp: "NavigationMenuItem", module: "navigation-menu", cls: "navigation-menu-item", tag: "li", consume: ["nav-item"] },
  { comp: "NavigationMenuContent", module: "navigation-menu", cls: "navigation-menu-content", consume: ["menu"] },
  // Popover / Hover Card parts (contents are matched in map(): side, align and offset)
  { comp: "PopoverHeader", module: "popover", cls: "popover-header" },
  { comp: "PopoverTitle", module: "popover", cls: "popover-title" },
  { comp: "PopoverDescription", module: "popover", cls: "popover-description" },
  // Toast (the container and toasts are matched in map())
  { comp: "ToastTitle", module: "toast", cls: "toast-title" },
  { comp: "ToastDescription", module: "toast", cls: "toast-description" },
  { comp: "ToastAction", module: "toast", cls: "toast-action", tag: "button", consume: ["btn", "btn-solid", "theme-primary", "btn-sm"], drop: ["type", "data-bs-dismiss"] },
  { comp: "ToastClose", module: "toast", cls: "toast-close", tag: "button", noChildren: true, drop: ["type", "data-bs-dismiss", "aria-label"] },
  // Tabs (the root and triggers are matched in map())
  { comp: "TabsList", module: "tabs", cls: "tabs-list", consume: ["nav"], props: { "tabs-list-line": ["variant", "line"] }, drop: ["role", "aria-orientation"] },
  { comp: "TabsContent", module: "tabs", cls: "tab-pane", consume: ["active", "show", "fade"], attrProps: { "data-value": "value" },
    drop: ["id", "role", "aria-labelledby", "tabindex"] },
  // Sidebar (the root dialog, trigger, menu buttons and skeletons are matched in map())
  { comp: "SidebarProvider", module: "sidebar", cls: "sidebar-wrapper" },
  { comp: "SidebarInset", module: "sidebar", cls: "sidebar-inset" },
  { comp: "SidebarRail", module: "sidebar", cls: "sidebar-rail", tag: "button", noChildren: true,
    drop: ["type", "data-bs-toggle", "data-bs-target", "aria-label", "tabindex", "aria-controls", "title"] },
  { comp: "SidebarHeader", module: "sidebar", cls: "sidebar-header" },
  { comp: "SidebarFooter", module: "sidebar", cls: "sidebar-footer" },
  { comp: "SidebarContent", module: "sidebar", cls: "sidebar-content" },
  { comp: "SidebarGroup", module: "sidebar", cls: "sidebar-group" },
  { comp: "SidebarGroupLabel", module: "sidebar", cls: "sidebar-group-label" },
  { comp: "SidebarGroupAction", module: "sidebar", cls: "sidebar-group-action", drop: ["type"] },
  { comp: "SidebarGroupContent", module: "sidebar", cls: "sidebar-group-content" },
  { comp: "SidebarMenu", module: "sidebar", cls: "sidebar-menu", tag: "ul" },
  { comp: "SidebarMenuItem", module: "sidebar", cls: "sidebar-menu-item", tag: "li" },
  { comp: "SidebarMenuAction", module: "sidebar", cls: "sidebar-menu-action", bools: { "sidebar-menu-action-hover": "showOnHover" }, drop: ["type"] },
  { comp: "SidebarMenuBadge", module: "sidebar", cls: "sidebar-menu-badge" },
  { comp: "SidebarMenuSub", module: "sidebar", cls: "sidebar-menu-sub", tag: "ul" },
  { comp: "SidebarMenuSubItem", module: "sidebar", cls: "sidebar-menu-sub-item", tag: "li" },
  { comp: "SidebarMenuSubButton", module: "sidebar", cls: "sidebar-menu-sub-button", props: { "sidebar-menu-sub-button-sm": ["size", "sm"] }, bools: { active: "isActive" } },
  { comp: "SidebarInput", module: "sidebar", cls: "sidebar-input", tag: "input", consume: ["form-control"] },
  { comp: "SidebarSeparator", module: "sidebar", cls: "sidebar-separator", tag: "hr" },
  // Chart
  { comp: "ChartContainer", module: "chart", cls: "chart" },
  { comp: "ChartTooltip", module: "chart", cls: "chart-tooltip" },
  { comp: "ChartTooltipContent", module: "chart", cls: "chart-tooltip-content" },
  { comp: "ChartLegend", module: "chart", cls: "chart-legend" },
  { comp: "ChartLegendContent", module: "chart", cls: "chart-legend-content" },
  // Command (input wrapper and dialog root are matched in mapComposite)
  { comp: "Command", module: "command", cls: "command" },
  { comp: "CommandList", module: "command", cls: "command-list", drop: ["role"] },
  { comp: "CommandEmpty", module: "command", cls: "command-empty" },
  // CommandGroup is matched in mapComposite (heading text becomes a prop).
  { comp: "CommandItem", module: "command", cls: "command-item", tag: "button", drop: ["role", "type"] },
  { comp: "CommandShortcut", module: "command", cls: "command-shortcut", tag: "span" },
  { comp: "CommandSeparator", module: "command", cls: "command-separator", tag: "hr" },
  // Data Table
  { comp: "DataTable", module: "data-table", cls: "data-table" },
  { comp: "DataTableToolbar", module: "data-table", cls: "data-table-toolbar" },
  { comp: "DataTableContent", module: "data-table", cls: "data-table-content" },
  { comp: "DataTableColumnHeader", module: "data-table", cls: "data-table-column-header", tag: "button", drop: ["type"] },
  { comp: "DataTablePagination", module: "data-table", cls: "data-table-pagination" },
  // Resizable
  { comp: "ResizablePanelGroup", module: "resizable", cls: "resizable-panel-group", attrProps: { "data-direction": "direction" } },
  { comp: "ResizablePanel", module: "resizable", cls: "resizable-panel" },
  // Message
  { comp: "Message", module: "message", cls: "message", props: { "message-end": ["align", "end"] } },
  { comp: "MessageGroup", module: "message", cls: "message-group" },
  { comp: "MessageAvatar", module: "message", cls: "message-avatar" },
  { comp: "MessageContent", module: "message", cls: "message-content" },
  { comp: "MessageHeader", module: "message", cls: "message-header" },
  { comp: "MessageFooter", module: "message", cls: "message-footer" },
  // Bubble
  { comp: "Bubble", module: "bubble", cls: "bubble", props: { "bubble-secondary": ["variant", "secondary"], "bubble-muted": ["variant", "muted"], "bubble-tinted": ["variant", "tinted"], "bubble-outline": ["variant", "outline"], "bubble-ghost": ["variant", "ghost"], "bubble-destructive": ["variant", "destructive"], "bubble-end": ["align", "end"] } },
  { comp: "BubbleGroup", module: "bubble", cls: "bubble-group" },
  { comp: "BubbleContent", module: "bubble", cls: "bubble-content", asChildTags: ["button", "a"] },
  { comp: "BubbleReactions", module: "bubble", cls: "bubble-reactions", attrProps: { "data-side": "side", "data-align": "align" } },
  // Attachment
  { comp: "Attachment", module: "attachment", cls: "attachment", props: { "attachment-idle": ["state", "idle"], "attachment-uploading": ["state", "uploading"], "attachment-processing": ["state", "processing"], "attachment-error": ["state", "error"], "attachment-sm": ["size", "sm"], "attachment-xs": ["size", "xs"], "attachment-vertical": ["orientation", "vertical"] }, drop: ["aria-busy"] },
  { comp: "AttachmentGroup", module: "attachment", cls: "attachment-group", drop: ["role", "tabindex"] },
  { comp: "AttachmentMedia", module: "attachment", cls: "attachment-media", props: { "attachment-media-image": ["variant", "image"] } },
  { comp: "AttachmentContent", module: "attachment", cls: "attachment-content" },
  { comp: "AttachmentTitle", module: "attachment", cls: "attachment-title" },
  { comp: "AttachmentDescription", module: "attachment", cls: "attachment-description", tag: "p" },
  { comp: "AttachmentActions", module: "attachment", cls: "attachment-actions" },
  { comp: "AttachmentAction", module: "attachment", cls: "attachment-action", tag: "button", consume: ["btn", "btn-text", "btn-icon", "btn-sm"], drop: ["type"] },
  { comp: "AttachmentTrigger", module: "attachment", cls: "attachment-trigger", asChildTags: ["a"], noChildren: true },
  // Marker
  { comp: "Marker", module: "marker", cls: "marker", asChildTags: ["a", "button"], props: { "marker-border": ["variant", "border"], "marker-separator": ["variant", "separator"] } },
  { comp: "MarkerIcon", module: "marker", cls: "marker-icon", drop: ["aria-hidden"] },
  { comp: "MarkerContent", module: "marker", cls: "marker-content" },
  // Questionnaire
  { comp: "Questionnaire", module: "questionnaire", cls: "questionnaire", tag: "form" },
  { comp: "QuestionnaireProgress", module: "questionnaire", cls: "questionnaire-progress" },
  { comp: "QuestionnaireItem", module: "questionnaire", cls: "questionnaire-item", tag: "fieldset", attrBools: { "data-invalid": "invalid", "data-multiple": "multiple" } },
  { comp: "QuestionnaireTitle", module: "questionnaire", cls: "questionnaire-title", tag: "legend" },
  { comp: "QuestionnaireDescription", module: "questionnaire", cls: "questionnaire-description", tag: "p" },
  { comp: "QuestionnaireChoices", module: "questionnaire", cls: "questionnaire-choices" },
  { comp: "QuestionnaireChoice", module: "questionnaire", cls: "questionnaire-choice", tag: "label" },
  { comp: "QuestionnaireChoiceLabel", module: "questionnaire", cls: "questionnaire-choice-label", tag: "span" },
  { comp: "QuestionnaireChoiceDescription", module: "questionnaire", cls: "questionnaire-choice-description", tag: "span" },
  { comp: "QuestionnaireChoiceShortcut", module: "questionnaire", cls: "questionnaire-choice-shortcut", tag: "span" },
  { comp: "QuestionnaireInput", module: "questionnaire", cls: "questionnaire-input", tag: "input", consume: ["form-control"] },
  { comp: "QuestionnaireError", module: "questionnaire", cls: "questionnaire-error", drop: ["role"] },
  { comp: "QuestionnaireActions", module: "questionnaire", cls: "questionnaire-actions" },
  { comp: "QuestionnairePrevious", module: "questionnaire", cls: "questionnaire-previous", tag: "button", consume: ["btn", "btn-solid", "btn-outline", "btn-text", "theme-primary"], asChildTags: ["a"] },
  { comp: "QuestionnaireSkip", module: "questionnaire", cls: "questionnaire-skip", tag: "button", consume: ["btn", "btn-solid", "btn-outline", "btn-text", "theme-primary"], asChildTags: ["a"] },
  { comp: "QuestionnaireNext", module: "questionnaire", cls: "questionnaire-next", tag: "button", consume: ["btn", "btn-solid", "btn-outline", "btn-text", "theme-primary"], asChildTags: ["a"] },
  { comp: "QuestionnaireSubmit", module: "questionnaire", cls: "questionnaire-submit", tag: "button", consume: ["btn", "btn-solid", "btn-outline", "btn-text", "theme-primary"], asChildTags: ["a"] },
  // Floating Label (the <label> stays plain; the control maps to Input / Textarea / NativeSelect)
  { comp: "FloatingLabel", module: "floating-label", cls: "form-floating", bools: { "form-floating-always": "alwaysFloat" } },
  // Password Strength (the meter is matched in mapComposite: level and options come from data-bs-*)
  { comp: "PasswordStrengthText", module: "password-strength", cls: "strength-text", drop: ["aria-live"], noChildren: true },
  // Stepper (root, items and indicators are matched in mapComposite)
  { comp: "StepperTitle", module: "stepper", cls: "stepper-title" },
  { comp: "StepperDescription", module: "stepper", cls: "stepper-description", tag: "p" },
  // Trace (collapsible roots are matched in mapComposite)
  { comp: "Trace", module: "trace", cls: "trace" },
  { comp: "TraceIcon", module: "trace", cls: "trace-icon", tag: "span", drop: ["aria-hidden"] },
  { comp: "TraceTitle", module: "trace", cls: "trace-title", tag: "span" },
  { comp: "TraceDescription", module: "trace", cls: "trace-description", tag: "span" },
  { comp: "TraceCollapsibleContent", module: "trace", cls: "trace-collapsible-content", consume: ["collapse", "show"], drop: ["id"] },
  // Image (responsive / thumbnail <img> is matched in map(); figure parts here)
  { comp: "Figure", module: "image", cls: "figure", tag: "figure" },
  { comp: "FigureCaption", module: "image", cls: "figure-caption", tag: "figcaption" },
  { comp: "Picture", module: "image", tag: "picture" },
];

for (const r of RULES) {
  COMPONENTS[r.comp] ??= { module: r.module };
}

/** Registers a component (or a helper or constant) matched in map(). */
function reg(comp: string, module: string): string {
  COMPONENTS[comp] ??= { module };
  return comp;
}

reg("CodeBlockContent", "code-block");
reg("CodeBlockCopyButton", "code-block");
reg("PasswordStrength", "password-strength");
reg("Stepper", "stepper");
reg("StepperItem", "stepper");
reg("StepperIndicator", "stepper");
reg("Accordion", "accordion");
reg("AccordionItem", "accordion");
reg("AccordionTrigger", "accordion");
reg("Collapsible", "collapsible");
reg("CollapsibleTrigger", "collapsible");
reg("Carousel", "carousel");
reg("ResizableHandle", "resizable");
reg("InputOTP", "input-otp");
reg("InputOTPGroup", "input-otp");
reg("InputOTPSlot", "input-otp");
reg("InputOTPSeparator", "input-otp");
reg("Calendar", "calendar");
reg("DatePicker", "date-picker");
reg("DatePickerTrigger", "date-picker");
reg("CommandDialog", "command");
reg("CommandInput", "command");
reg("CommandGroup", "command");
reg("TraceLine", "trace");
reg("TraceCollapsible", "trace");
reg("TraceCollapsibleTrigger", "trace");
const OTP_PATTERNS: Record<string, string> = {
  numeric: reg("REGEXP_ONLY_DIGITS", "input-otp"),
  alpha: reg("REGEXP_ONLY_CHARS", "input-otp"),
  alphanumeric: reg("REGEXP_ONLY_DIGITS_AND_CHARS", "input-otp"),
};
reg("NavigationMenuTrigger", "navigation-menu");
reg("NavigationMenuLink", "navigation-menu");
reg("navigationMenuTriggerStyle", "navigation-menu");
reg("Popover", "popover");
reg("PopoverTrigger", "popover");
reg("PopoverContent", "popover");
reg("HoverCard", "hover-card");
reg("HoverCardTrigger", "hover-card");
reg("HoverCardContent", "hover-card");
reg("Tooltip", "tooltip");
reg("TooltipTrigger", "tooltip");
reg("TooltipContent", "tooltip");
reg("Toaster", "toast");
reg("Toast", "toast");
reg("buttonVariants", "button");

// Menus: Dropdown Menu, Context Menu and Menubar share Bootstrap's .menu markup and part names.
const MENU_MODULES: Record<string, string> = { DropdownMenu: "dropdown-menu", ContextMenu: "context-menu", Menubar: "menubar" };
const MENU_PARTS = ["", "Menu", "Trigger", "Content", "Label", "Item", "CheckboxItem", "RadioGroup", "RadioItem", "Shortcut", "Separator", "Sub", "SubTrigger", "SubContent"];
function menuPart(prefix: string, part: string): string {
  const comp = prefix + part;
  return reg(comp, MENU_MODULES[prefix]);
}
for (const prefix of Object.keys(MENU_MODULES)) {
  for (const part of MENU_PARTS) if (part !== "Menu" || prefix === "Menubar") menuPart(prefix, part);
}
/** Prefix of the menu family an element belongs to (a bare .menu is a Dropdown Menu's). */
function menuPrefix(el: El): string {
  for (let p = PARENT.get(el); p; p = PARENT.get(p)) {
    const c = classesOf(p);
    if (c.includes("context-menu")) return "ContextMenu";
    if (c.includes("menubar")) return "Menubar";
    if (c.includes("dropdown-menu")) return "DropdownMenu";
  }
  return "DropdownMenu";
}

// Select and Combobox: Bootstrap's combobox (.select root, .menu / .menu-item options).
reg("Select", "select");
reg("SelectTrigger", "select");
reg("SelectValue", "select");
reg("SelectContent", "select");
reg("SelectGroup", "select");
reg("SelectLabel", "select");
reg("SelectItem", "select");
reg("SelectSeparator", "select");
reg("Combobox", "combobox");
reg("ComboboxTrigger", "combobox");
reg("ComboboxContent", "combobox");
reg("ComboboxInput", "combobox");
reg("ComboboxEmpty", "combobox");
reg("ComboboxList", "combobox");
reg("ComboboxControl", "combobox");
reg("ComboboxControlInput", "combobox");
reg("ComboboxControlList", "combobox");
reg("ComboboxControlItem", "combobox");
for (const part of ["Value", "Group", "Label", "Item", "Separator"]) {
  reg(`Combobox${part}`, "combobox");
}
/** The option list of a ComboboxControl: a .menu next to a .combobox-control. */
function isControlList(el: El | null): boolean {
  if (!el || !classesOf(el).includes("menu")) return false;
  const parent = PARENT.get(el);
  return !!parent && parent.children.some((c) => c.type === "el" && classesOf(c).includes("combobox-control"));
}
/** Select or Combobox, for the shared option parts (a Combobox has a .combobox-trigger). */
function selectFamily(el: El): "Select" | "Combobox" {
  const root = classesOf(el).includes("select") ? el : findUp(el, (p) => classesOf(p).includes("select"));
  return root && findAll(root.children, (c) => classesOf(c).includes("combobox-trigger")).length ? "Combobox" : "Select";
}
function findUp(el: El, pred: (p: El) => boolean): El | null {
  for (let p = PARENT.get(el); p; p = PARENT.get(p)) if (pred(p)) return p;
  return null;
}

// Navbar, Nav Overflow, Scrollspy
reg("Navbar", "navbar");
reg("NavbarToggle", "navbar");
reg("NavbarContent", "navbar");
reg("NavOverflow", "nav-overflow");
reg("Scrollspy", "scrollspy");
reg("ScrollspyLink", "scrollspy");

// Tabs, Sidebar
reg("Tabs", "tabs");
reg("TabsTrigger", "tabs");
reg("Sidebar", "sidebar");
reg("SidebarTrigger", "sidebar");
reg("SidebarMenuButton", "sidebar");
reg("SidebarMenuSkeleton", "sidebar");

function applyRule(el: El, parent: El | null, cls: string[]): Mapped | null {
  for (const r of RULES) {
    if (r.cls ? !cls.includes(r.cls) : !r.tag) continue;
    if (r.all && !r.all.every((c) => cls.includes(c))) continue;
    if (r.tag && el.tag !== r.tag) continue;
    if (r.within && !(parent && classesOf(parent).includes(r.within))) continue;
    if (r.inside && !hasAncestor(el, r.inside)) continue;
    const props: [string, string][] = [];
    for (const [c, pv] of Object.entries(r.props ?? {})) if (cls.includes(c)) props.push(pv);
    for (const [a, p] of Object.entries(r.attrProps ?? {})) {
      const v = attr(el, a);
      if (v !== undefined && v !== null) props.push([p, v]);
    }
    const consumed = new Set([r.cls ?? "", ...(r.all ?? []), ...(r.consume ?? []), ...Object.keys(r.props ?? {}), ...Object.keys(r.bools ?? {})]);
    const asChild = Boolean(r.asChildTags?.includes(el.tag));
    const dropped = new Set([...(r.drop ?? []), ...Object.keys(r.attrProps ?? {}), ...Object.keys(r.attrBools ?? {})]);
    const attrBools = Object.entries(r.attrBools ?? {}).filter(([a]) => hasAttr(el, a) && attr(el, a) !== "false").map(([, b]) => b);
    return {
      comp: r.comp,
      tag: el.tag,
      props,
      attrs: el.attrs.filter(([n]) => n !== "class" && !dropped.has(n)),
      classes: cls.filter((c) => !consumed.has(c)),
      children: r.noChildren ? [] : el.children,
      asChild,
      checked: false,
      bools: [...Object.entries(r.bools ?? {}).filter(([c]) => cls.includes(c)).map(([, b]) => b), ...attrBools],
    };
  }
  return null;
}

function hasAncestor(el: El, c: string): boolean {
  for (let p = PARENT.get(el); p; p = PARENT.get(p)) if (classesOf(p).includes(c)) return true;
  return false;
}

interface Mapped {
  comp: string;
  /** Native element the component renders (used for asChild links). */
  tag: string;
  props: [string, string][];
  attrs: Attr[];
  classes: string[];
  children: Node[];
  asChild: boolean;
  /** Boolean "checked" state passed as a prop (Checkbox, Switch). */
  checked: boolean;
  /** Non-string props: `name={expr}`. */
  exprProps?: [string, string][];
  /** Boolean props set to true, as bare attributes. */
  bools?: string[];
  /** Generated children (already serialized), instead of `children`. */
  rawChildren?: (used: Set<string>) => string;
  /** Verbatim text of a <pre>: shown as `{`…`}`. */
  codeText?: string;
  /** Non-component imports the markup needs (buttonVariants, REGEXP_ONLY_DIGITS …). */
  uses?: string[];
}

type El = Extract<Node, { type: "el" }>;
const isEl = (n: Node): n is El => n.type === "el";
const childEls = (el: El) => el.children.filter(isEl);
function findAll(nodes: Node[], pred: (el: El) => boolean, out: El[] = []): El[] {
  for (const n of nodes) {
    if (!isEl(n)) continue;
    if (pred(n)) out.push(n);
    findAll(n.children, pred, out);
  }
  return out;
}
const attr = (el: El, name: string) => el.attrs.find(([n]) => n === name)?.[1];
const hasAttr = (el: El, name: string) => el.attrs.some(([n]) => n === name);
/** Number literal if the string is one, else a quoted string (for expression props). */
const literal = (v: string) => (/^-?\d+(\.\d+)?$/.test(v) ? v : JSON.stringify(v));

const classesOf = (el: Extract<Node, { type: "el" }>) => (el.attrs.find(([n]) => n === "class")?.[1] ?? "").split(/\s+/).filter(Boolean);
const without = (attrs: Attr[], ...names: string[]) => attrs.filter(([n]) => n !== "class" && !names.includes(n));

function map(el: El, parent: El | null = null): Mapped | null {
  const cls = classesOf(el);
  const parentHas = (c: string) => (parent ? classesOf(parent).includes(c) : false);
  const has = (c: string) => cls.includes(c);
  const rest = (consumed: string[]) => cls.filter((c) => !consumed.includes(c));
  const base = (comp: string, consumed: string[], extra: Partial<Mapped> = {}): Mapped => ({
    comp,
    tag: el.tag,
    props: [],
    attrs: without(el.attrs),
    classes: rest(consumed),
    children: el.children,
    asChild: false,
    checked: false,
    ...extra,
  });

  const ruled = applyRule(el, parent, cls);
  if (ruled) return ruled;
  const composite = mapComposite({ el, parent, cls, has, parentHas, base });
  if (composite) return composite;

  // Breadcrumb: <nav aria-label="breadcrumb"> around an <ol class="breadcrumb">.
  if (el.tag === "nav" && childEls(el).some((c) => classesOf(c).includes("breadcrumb"))) {
    COMPONENTS.Breadcrumb ??= { module: "breadcrumb" };
    return base("Breadcrumb", [], { attrs: without(el.attrs, "aria-label") });
  }
  // Table: <div class="table-container"><table class="table">…</table></div> is one <Table>.
  if (has("table-container")) {
    const table = childEls(el).find((c) => c.tag === "table" && classesOf(c).includes("table"));
    if (table && childEls(el).length === 1) {
      COMPONENTS.Table ??= { module: "table" };
      return { ...base("Table", ["table-container"]), attrs: without(table.attrs), classes: classesOf(table).filter((c) => c !== "table"), children: table.children };
    }
  }
  // Aspect Ratio: ratio-16x9 etc. or --bs-ratio -> ratio={16 / 9}.
  const ratioClass = cls.find((c) => /^ratio-\d+x\d+$/.test(c));
  if (has("aspect-ratio")) {
    COMPONENTS.AspectRatio ??= { module: "aspect-ratio" };
    const style = attr(el, "style") ?? "";
    const fromStyle = style.match(/--bs-ratio:\s*([^;]+);?\s*/);
    const ratio = ratioClass ? ratioClass.slice(6).replace("x", " / ") : fromStyle?.[1].trim();
    const restStyle = style.replace(/--bs-ratio:\s*[^;]+;?\s*/, "").trim();
    return base("AspectRatio", ["aspect-ratio", ...(ratioClass ? [ratioClass] : [])], {
      exprProps: ratio ? [["ratio", ratio]] : [],
      attrs: without(el.attrs, "style").concat(restStyle ? [["style", restStyle]] : []),
    });
  }
  // Separator: .separator (horizontal) or Bootstrap's .vr (vertical); role="separator" = not decorative.
  if ((has("separator") || (has("vr") && el.tag === "div")) && !has("btn-group-separator")) {
    COMPONENTS.Separator ??= { module: "separator" };
    return base("Separator", ["separator", "vr"], {
      props: has("vr") ? [["orientation", "vertical"]] : [],
      exprProps: attr(el, "role") === "separator" ? [["decorative", "false"]] : [],
      attrs: without(el.attrs, "role", "aria-orientation"),
      children: [],
    });
  }
  // Progress: value from aria-valuenow, max when it isn't 100; the bar is built in.
  if (has("progress") && attr(el, "role") === "progressbar") {
    COMPONENTS.Progress ??= { module: "progress" };
    const now = attr(el, "aria-valuenow");
    const max = attr(el, "aria-valuemax");
    return base("Progress", ["progress"], {
      exprProps: [...(now != null ? [["value", now] as [string, string]] : []), ...(max != null && max !== "100" ? [["max", max] as [string, string]] : [])],
      attrs: without(el.attrs, "role", "aria-valuenow", "aria-valuemin", "aria-valuemax"),
      children: [],
    });
  }
  // Overlay content: <dialog class="dialog|drawer …"> (the close X and drawer handle are built in).
  if (el.tag === "dialog") {
    const family = familyOf(el);
    if (family) {
      const comp = `${family.root}Content`;
      COMPONENTS[comp] ??= { module: family.module };
      const kids = el.children;
      const isClose = (n?: Node) => Boolean(n && isEl(n) && classesOf(n).includes("btn-close"));
      const isHandle = (n?: Node) => Boolean(n && isEl(n) && classesOf(n).includes("drawer-handle"));
      const hasClose = kids.some(isClose);
      const children = kids.filter((n, i) => !isClose(n) && !isHandle(n) && !(n.type === "text" && !n.value.trim() && (isClose(kids[i + 1]) || isHandle(kids[i + 1]))));
      const props: [string, string][] = [];
      if (family === FAMILIES.AlertDialog && has("dialog-sm")) props.push(["size", "sm"]);
      if (family === FAMILIES.Sheet) {
        const side = has("drawer-start") ? "left" : has("drawer-top") ? "top" : has("drawer-bottom") ? "bottom" : null;
        if (side) props.push(["side", side]);
      }
      const exprProps: [string, string][] = !hasClose && (family === FAMILIES.Dialog || family === FAMILIES.Sheet) ? [["showCloseButton", "false"]] : [];
      return base(comp, ["dialog", "alert-dialog", "drawer", "sheet", "drawer-start", "drawer-end", "drawer-top", "drawer-bottom", ...(family === FAMILIES.AlertDialog ? ["dialog-sm"] : [])], {
        props, exprProps, children,
        attrs: without(el.attrs, "id", "aria-labelledby", "aria-describedby", "role", "data-bs-backdrop"),
      });
    }
  }
  // Alert Dialog footer buttons: the last is the Action, the others Cancel.
  if (el.tag === "button" && parentHas("dialog-footer") && familyAround(el) === FAMILIES.AlertDialog && parent) {
    const buttons = childEls(parent).filter((c) => c.tag === "button");
    const action = buttons[buttons.length - 1] === el;
    const comp = action ? "AlertDialogAction" : "AlertDialogCancel";
    const variant = action ? (has("theme-danger") ? "destructive" : has("btn-outline") ? "outline" : null)
      : has("btn-text") ? "ghost" : has("btn-solid") ? "default" : null;
    return base(comp, ["btn", "btn-solid", "btn-outline", "btn-text", "theme-primary", "theme-danger", "theme-secondary"], {
      props: variant ? [["variant", variant]] : [],
      attrs: without(el.attrs, "type", "data-bs-dismiss"),
    });
  }
  // Pagination links are buttons: ghost, outline when current (isActive), icon-sized by default.
  if (el.tag === "a" && has("btn") && parentHas("page-item")) {
    COMPONENTS.PaginationLink ??= { module: "pagination" };
    const size = has("btn-icon") ? null : has("btn-sm") ? "sm" : has("btn-lg") ? "lg" : "default";
    return base("PaginationLink", ["btn", "btn-text", "btn-outline", "btn-icon", "btn-sm", "btn-lg"], {
      props: size ? [["size", size]] : [],
      attrs: without(el.attrs, "aria-current"),
      bools: has("btn-outline") ? ["isActive"] : [],
    });
  }

  // Close Button: Bootstrap's .btn-close (the icon is CSS). Dialog / Sheet / Command close X's are
  // dropped by their content components before they get here. aria-label="Close" is the default.
  if (el.tag === "button" && has("btn-close")) {
    reg("CloseButton", "close-button");
    return base("CloseButton", ["btn-close", "btn-close-sm"], {
      props: has("btn-close-sm") ? [["size", "sm"]] : [],
      attrs: without(el.attrs, "type", ...(attr(el, "aria-label") === "Close" ? ["aria-label"] : [])),
      children: [],
    });
  }
  // Chip: a <span>, a link (asChild / as="a"), an action <button> (asChild / as="button"), or a
  // selectable <button aria-pressed> (defaultPressed).
  if ((el.tag === "span" || el.tag === "a" || el.tag === "button") && has("chip")) {
    reg("Chip", "chip");
    const pressed = attr(el, "aria-pressed");
    const selectable = el.tag === "button" && (pressed === "true" || pressed === "false");
    return base("Chip", ["chip", "chip-outline"], {
      props: has("chip-outline") ? [["variant", "outline"]] : [],
      attrs: without(el.attrs, ...(selectable ? ["type", "aria-pressed"] : [])),
      bools: selectable && pressed === "true" ? ["defaultPressed"] : [],
      exprProps: selectable && pressed === "false" ? [["defaultPressed", "false"]] : [],
      asChild: el.tag === "a" || (el.tag === "button" && !selectable),
    });
  }
  // aria-label="Remove" is ChipRemove's default; the X is built in.
  if (el.tag === "button" && has("chip-dismiss")) {
    reg("ChipRemove", "chip");
    return base("ChipRemove", ["chip-dismiss"], {
      attrs: without(el.attrs, "type", ...(attr(el, "aria-label") === "Remove" ? ["aria-label"] : [])),
      children: [],
    });
  }
  // List Group: a <ul> (an <ol> when numbered); any other element (div, nav) is asChild / as.
  if (has("list-group")) {
    reg("ListGroup", "list-group");
    const numbered = has("list-group-numbered");
    const props: [string, string][] = [];
    if (has("list-group-flush")) props.push(["variant", "flush"]);
    if (has("list-group-horizontal")) props.push(["orientation", "horizontal"]);
    return base("ListGroup", ["list-group", "list-group-flush", "list-group-numbered", "list-group-horizontal"], {
      props,
      bools: numbered ? ["numbered"] : [],
      asChild: el.tag !== (numbered ? "ol" : "ul"),
    });
  }
  // List Group items: an <li>; <a>, <button>, <label> (actions) and <div> are asChild / as. The
  // component adds .list-group-item-action, aria-current="true" (active) and the disabled state.
  if (has("list-group-item")) {
    reg("ListGroupItem", "list-group");
    const isButton = el.tag === "button";
    const disabled = has("disabled") || (isButton && hasAttr(el, "disabled")) || attr(el, "aria-disabled") === "true";
    return base("ListGroupItem", ["list-group-item", "list-group-item-action", "active", "disabled"], {
      attrs: without(el.attrs, "aria-disabled", ...(isButton ? ["disabled"] : []), ...(attr(el, "aria-current") === "true" ? ["aria-current"] : [])),
      bools: [...(has("active") ? ["active"] : []), ...(disabled ? ["disabled"] : [])],
      asChild: el.tag !== "li",
    });
  }

  // Toggle: a pressed-state button (before Button, which also matches .btn).
  if (el.tag === "button" && has("toggle")) {
    const props: [string, string][] = [];
    if (has("toggle-outline")) props.push(["variant", "outline"]);
    if (has("btn-sm")) props.push(["size", "sm"]);
    if (has("btn-lg")) props.push(["size", "lg"]);
    return base("Toggle", ["btn", "toggle", "toggle-outline", "btn-sm", "btn-lg"], {
      props,
      attrs: without(el.attrs, "type", "data-bs-toggle", "aria-pressed"),
      bools: attr(el, "aria-pressed") === "true" ? ["defaultPressed"] : [],
    });
  }
  // Toggle Group items: <label class="btn toggle btn-check"><input …>…</label>
  if (el.tag === "label" && has("btn-check") && has("toggle")) {
    const input = childEls(el).find((c) => c.tag === "input");
    const siblings = parent ? childEls(parent).filter((c) => classesOf(c).includes("btn-check")) : [el];
    const shared = (c: string) => siblings.every((s) => classesOf(s).includes(c));
    const props: [string, string][] = [];
    for (const [c, k, v] of [["toggle-outline", "variant", "outline"], ["btn-sm", "size", "sm"], ["btn-lg", "size", "lg"]] as const) {
      if (has(c) && !shared(c)) props.push([k, v]);
    }
    if (input) props.unshift(["value", attr(input, "value") ?? ""]);
    const inputAttrs = input ? input.attrs.filter(([n]) => ["aria-label", "id"].includes(n)) : [];
    return base("ToggleGroupItem", ["btn", "toggle", "toggle-outline", "btn-check", "btn-sm", "btn-lg"], {
      props,
      attrs: [...without(el.attrs), ...inputAttrs],
      bools: input && hasAttr(input, "disabled") ? ["disabled"] : [],
      children: el.children.filter((c) => c !== input),
    });
  }
  if (has("toggle-group")) {
    const items = childEls(el).filter((c) => classesOf(c).includes("btn-check"));
    const inputs = items.map((i) => childEls(i).find((c) => c.tag === "input")).filter((i): i is El => Boolean(i));
    const multiple = inputs.some((i) => attr(i, "type") === "checkbox");
    const checked = inputs.filter((i) => hasAttr(i, "checked")).map((i) => attr(i, "value") ?? "");
    const shared = (c: string) => items.length > 0 && items.every((i) => classesOf(i).includes(c));
    const props: [string, string][] = [["type", multiple ? "multiple" : "single"]];
    const exprProps: [string, string][] = [];
    if (shared("toggle-outline")) props.push(["variant", "outline"]);
    if (shared("btn-sm")) props.push(["size", "sm"]);
    if (shared("btn-lg")) props.push(["size", "lg"]);
    if (multiple && checked.length) exprProps.push(["defaultValue", `[${checked.map((v) => JSON.stringify(v).replace(/"/g, "'")).join(", ")}]`]);
    if (!multiple && checked.length) props.push(["defaultValue", checked[0]]);
    // Spacing: .btn-group joins the items (spacing 0); --sb-toggle-group-spacing sets any other step.
    const spacingVar = /--sb-toggle-group-spacing:\s*([\d.]+);?\s*/;
    const style = attr(el, "style") ?? "";
    const spacing = has("btn-group") ? "0" : style.match(spacingVar)?.[1];
    const spacingProps: [string, string][] = spacing !== undefined ? [["spacing", spacing]] : [];
    const restStyle = style.replace(spacingVar, "").trim();
    const attrs = without(el.attrs, "role", "style").concat(restStyle ? [["style", restStyle]] : []);
    return base("ToggleGroup", ["btn-group", "toggle-group"], {
      props,
      exprProps: [...spacingProps, ...exprProps],
      attrs,
    });
  }
  if (has("btn-group") || has("btn-group-vertical")) {
    return base("ButtonGroup", ["btn-group", "btn-group-vertical"], {
      props: has("btn-group-vertical") ? [["orientation", "vertical"]] : [],
      attrs: without(el.attrs, "role"),
    });
  }
  if (has("btn-group-separator")) {
    return base("ButtonGroupSeparator", ["btn-group-separator"], { attrs: without(el.attrs, "role", "aria-orientation") });
  }
  if (has("btn-group-text")) return base("ButtonGroupText", ["btn-group-text"]);

  // Input Group
  if (has("input-group")) return base("InputGroup", ["input-group"], { attrs: without(el.attrs, "role") });
  if (has("input-group-text")) {
    // An addon's align places it whatever its DOM order, so one after the input is inline-end.
    const afterControl = parent ? childEls(parent).slice(0, childEls(parent).indexOf(el)).some((c) => classesOf(c).includes("form-control")) : false;
    const align = attr(el, "data-align")
      ?? (has("input-group-text-block-start") ? "block-start" : has("input-group-text-block-end") ? "block-end" : afterControl ? "inline-end" : null);
    return base("InputGroupAddon", ["input-group-text", "input-group-text-block-start", "input-group-text-block-end"], {
      props: align && align !== "inline-start" ? [["align", align]] : [],
      attrs: without(el.attrs, "data-align"),
    });
  }
  if (el.tag === "button" && has("btn") && parentHas("input-group-text")) {
    const variant = has("btn-outline") ? "outline" : has("btn-text") ? "ghost" : has("btn-link") ? "link"
      : has("theme-secondary") ? "secondary" : has("theme-danger") ? "destructive" : "default";
    const size = attr(el, "data-size") ?? (has("btn-icon") ? "icon-xs" : "xs");
    const props: [string, string][] = [];
    if (variant !== "ghost") props.push(["variant", variant]);
    if (size !== "xs") props.push(["size", size]);
    return base("InputGroupButton", ["btn", "btn-solid", "btn-outline", "btn-text", "btn-link", "btn-icon", "btn-sm", "theme-primary", "theme-secondary", "theme-danger"], {
      props,
      attrs: without(el.attrs, "data-size").filter(([n, v]) => !(n === "type" && v === "button")),
    });
  }
  if (el.tag === "span" && has("input-group-label")) return base("InputGroupText", ["input-group-label"]);
  if (el.tag === "input" && has("form-control") && parentHas("input-group")) return base("InputGroupInput", ["form-control"]);
  if (el.tag === "textarea" && has("form-control") && parentHas("input-group")) return base("InputGroupTextarea", ["form-control"]);

  // Field
  if (el.tag === "fieldset" && has("field-set")) return base("FieldSet", ["field-set"]);
  if (el.tag === "legend" && has("field-legend")) {
    return base("FieldLegend", ["field-legend", "field-legend-label"], {
      props: has("field-legend-label") ? [["variant", "label"]] : [],
    });
  }
  if (has("field-group")) return base("FieldGroup", ["field-group"]);
  if (has("form-field")) {
    return base("Field", ["form-field", "form-field-horizontal"], {
      props: has("form-field-horizontal") ? [["orientation", "horizontal"]] : [],
      attrs: without(el.attrs, "role"),
    });
  }
  if (has("form-field-content")) return base("FieldContent", ["form-field-content"]);
  const inField = parentHas("form-field") || parentHas("form-field-content") || parentHas("field-set");
  if (el.tag === "label" && has("form-label") && inField) return base("FieldLabel", ["form-label"]);
  if (has("field-title")) return base("FieldTitle", ["field-title"]);
  if (has("form-text") && inField) return base("FieldDescription", ["form-text"]);
  if (has("field-separator")) {
    const span = childEls(el).find((c) => c.tag === "span");
    return base("FieldSeparator", ["field-separator"], { children: span ? span.children : [] });
  }
  if (has("field-error")) return base("FieldError", ["field-error"], { attrs: without(el.attrs, "role") });

  // Textarea, Native Select
  if (el.tag === "textarea" && has("form-control")) return base("Textarea", ["form-control"]);
  if (el.tag === "select" && has("form-control")) {
    const size: [string, string][] = has("form-control-sm") ? [["size", "sm"]] : [];
    return base("NativeSelect", ["form-control", "form-control-sm"], {
      props: size,
    });
  }
  if (el.tag === "option" && parent && (parent.tag === "select" || parent.tag === "optgroup")) return base("NativeSelectOption", []);
  if (el.tag === "optgroup") return base("NativeSelectOptGroup", []);

  // Radio Group
  if (has("radio-group")) {
    const checked = findAll(el.children, (c) => c.tag === "input" && classesOf(c).includes("radio") && hasAttr(c, "checked"))[0];
    return base("RadioGroup", ["radio-group"], {
      props: checked ? [["defaultValue", attr(checked, "value") ?? ""]] : [],
      attrs: without(el.attrs, "role"),
    });
  }
  // Outside a .radio-group (Questionnaire's choices) a radio stays a native input: name and checked are its own.
  if (el.tag === "input" && has("radio") && hasAncestor(el, "radio-group")) {
    return base("RadioGroupItem", ["radio"], {
      attrs: without(el.attrs, "type", "name", "checked"),
    });
  }

  // Slider: <div class="form-range"><input type="range" class="form-range-input" …></div>
  if (has("form-range")) {
    const input = childEls(el).find((c) => c.tag === "input");
    if (input) {
      const exprProps: [string, string][] = [];
      const value = attr(input, "value");
      if (value != null) exprProps.push(["defaultValue", literal(value)]);
      for (const [n, dflt] of [["min", "0"], ["max", "100"], ["step", "1"]] as const) {
        const v = attr(input, n);
        if (v != null && v !== dflt) exprProps.push([n, literal(v)]);
      }
      const rest = input.attrs.filter(([n]) => !["type", "class", "min", "max", "step", "value"].includes(n));
      return base("Slider", ["form-range"], {
        exprProps,
        attrs: [...without(el.attrs), ...rest.filter(([n]) => n !== "disabled")],
        bools: hasAttr(input, "disabled") ? ["disabled"] : [],
        children: [],
      });
    }
  }

  if ((el.tag === "button" || el.tag === "a") && has("btn")) {
    const variant = has("btn-outline") ? "outline" : has("btn-text") ? "ghost" : has("btn-link") ? "link"
      : has("theme-secondary") ? "secondary" : has("theme-danger") ? "destructive" : "default";
    const size = has("btn-icon") ? (has("btn-sm") ? "icon-sm" : has("btn-lg") ? "icon-lg" : "icon")
      : has("btn-sm") ? "sm" : has("btn-lg") ? "lg" : "default";
    const props: [string, string][] = [];
    if (variant !== "default") props.push(["variant", variant]);
    if (size !== "default") props.push(["size", size]);
    return base("Button", ["btn", "btn-solid", "btn-outline", "btn-text", "btn-link", "btn-icon", "btn-sm", "btn-lg", "theme-primary", "theme-secondary", "theme-danger"], {
      props,
      asChild: el.tag === "a",
    });
  }
  if ((el.tag === "span" || el.tag === "a") && has("badge")) {
    const variant = has("badge-outline") ? "outline" : has("theme-secondary") ? "secondary" : has("theme-danger") ? "destructive" : "default";
    return base("Badge", ["badge", "badge-outline", "theme-primary", "theme-secondary", "theme-danger"], {
      props: variant === "default" ? [] : [["variant", variant]],
      asChild: el.tag === "a",
    });
  }
  // Card: size, variant and orientation are classes on .card; an image's position is its class.
  if (has("card")) {
    const props: [string, string][] = [];
    if (has("card-sm")) props.push(["size", "sm"]);
    if (has("card-subtle")) props.push(["variant", "subtle"]);
    else if (has("card-translucent")) props.push(["variant", "translucent"]);
    if (has("card-row")) props.push(["orientation", "horizontal"]);
    return base("Card", ["card", "card-sm", "card-subtle", "card-translucent", "card-row"], { props });
  }
  if (el.tag === "img") {
    for (const position of ["top", "bottom", "start", "end"]) {
      if (has(`card-img-${position}`)) return base("CardImage", [`card-img-${position}`], { props: [["position", position]] });
    }
    if (has("card-img")) return base("CardImage", ["card-img"]);
    // Image: .img-fluid and/or .img-thumbnail (card images above take precedence).
    if (has("img-fluid") || has("img-thumbnail")) {
      COMPONENTS.Image ??= { module: "image" };
      return base("Image", ["img-fluid", "img-thumbnail"], {
        bools: [...(has("img-fluid") ? ["fluid"] : []), ...(has("img-thumbnail") ? ["thumbnail"] : [])],
      });
    }
  }
  if (el.tag === "p" && has("card-text")) return base("CardText", ["card-text"]);
  const simple: [string, string][] = [
    ["card-header", "CardHeader"], ["card-title", "CardTitle"], ["card-description", "CardDescription"],
    ["card-subtitle", "CardSubtitle"], ["card-action", "CardAction"], ["card-body", "CardContent"], ["card-footer", "CardFooter"],
    ["card-img-overlay", "CardImageOverlay"], ["card-group", "CardGroup"],
    ["alert-title", "AlertTitle"], ["alert-heading", "AlertTitle"], ["alert-description", "AlertDescription"],
  ];
  for (const [c, comp] of simple) if (has(c)) return base(comp, [c]);
  if (has("alert")) {
    const m = base("Alert", ["alert", "theme-danger"], { props: has("theme-danger") ? [["variant", "destructive"]] : [] });
    m.attrs = m.attrs.filter(([n, v]) => !(n === "role" && v === "alert"));
    return m;
  }
  if (el.tag === "input" && has("form-control")) return base("Input", ["form-control"]);
  // Only .form-label is the Label component: a bare <label> stays plain, so the HTML tab shows what Label renders.
  if (el.tag === "label" && has("form-label")) return base("Label", ["form-label"]);
  if (el.tag === "input" && has("check")) {
    const checked = el.attrs.some(([n]) => n === "checked");
    return base("Checkbox", ["check"], { attrs: without(el.attrs, "type", "checked"), checked });
  }
  if (has("switch")) {
    const input = el.children.find((c): c is Extract<Node, { type: "el" }> => c.type === "el" && c.tag === "input");
    if (input) {
      const size = has("switch-sm") ? "sm" : has("switch-lg") ? "lg" : null;
      return base("Switch", ["switch", "switch-sm", "switch-lg"], {
        props: size ? [["size", size]] : [],
        attrs: without(input.attrs, "type", "role", "checked"),
        checked: input.attrs.some(([n]) => n === "checked"),
        children: [],
      });
    }
  }
  // Last, so an element that is a component and a column stays that component with its classes.
  return mapGrid(el, parent, cls, base);
}

// ---------------------------------------------------------------------------
// Grid: <Container>, <Row> and <Col>. Their props are Bootstrap's grid classes read back.
// ---------------------------------------------------------------------------

const GRID_BP = "(?:(sm|md|lg|xl|2xl):)?";
/** Bootstrap's 2xl is the `xxl` prop: a prop's name can't start with a digit. */
const gridKey = (bp: string) => (bp === "2xl" ? "xxl" : bp);

/** Reads `name-N` and `bp:name-N` classes into one prop: `4`, `auto` or `{ base: 1, md: 2 }`. */
function gridProp(cls: string[], name: string, prop: string, out: Pick<Mapped, "props"> & { exprProps: [string, string][]; consumed: string[] }) {
  const re = new RegExp(`^${GRID_BP}${name}-(\\d+|auto)$`);
  const entries: [string, string][] = [];
  for (const c of cls) {
    const m = c.match(re);
    if (!m) continue;
    entries.push([m[1] ? gridKey(m[1]) : "base", m[2]]);
    out.consumed.push(c);
  }
  if (!entries.length) return;
  const literal = (v: string) => (/^\d+$/.test(v) ? v : `'${v}'`);
  if (entries.length > 1 || entries[0][0] !== "base") out.exprProps.push([prop, `{ ${entries.map(([k, v]) => `${k}: ${literal(v)}`).join(", ")} }`]);
  else if (/^\d+$/.test(entries[0][1])) out.exprProps.push([prop, entries[0][1]]);
  else out.props.push([prop, entries[0][1]]);
}

function mapGrid(el: El, parent: El | null, cls: string[], base: MapContext["base"]): Mapped | null {
  // Any element can be a row, a column or a container: asChild wraps it.
  const asChild = el.tag !== "div";
  const out = { props: [] as [string, string][], exprProps: [] as [string, string][], bools: [] as string[], consumed: [] as string[] };

  if (cls.includes("row")) {
    out.consumed.push("row");
    for (const [name, prop] of [["row-cols", "cols"], ["g", "gutter"], ["gx", "gutterX"], ["gy", "gutterY"]]) gridProp(cls, name, prop, out);
    return base("Row", out.consumed, { props: out.props, exprProps: out.exprProps, asChild });
  }

  if (parent && classesOf(parent).includes("row")) {
    const re = new RegExp(`^${GRID_BP}col(?:-(\\d+|auto))?$`);
    const widths = cls.flatMap((c) => {
      const m = c.match(re);
      return m ? [{ c, key: m[1] ? gridKey(m[1]) : "span", value: m[2] as string | undefined }] : [];
    });
    if (widths.length) {
      for (const { c, key, value } of widths) {
        out.consumed.push(c);
        // A bare .col is what <Col> renders with no width; beside other widths it is `span`.
        if (!value) { if (key !== "span" || widths.length > 1) out.bools.push(key); }
        else if (value === "auto") out.props.push([key, "auto"]);
        else out.exprProps.push([key, value]);
      }
      gridProp(cls, "offset", "offset", out);
      return base("Col", out.consumed, { props: out.props, exprProps: out.exprProps, bools: out.bools, asChild });
    }
  }

  const container = cls.find((c) => new RegExp(`^(?:container|container-fluid|${GRID_BP.slice(0, -1)}container)$`).test(c));
  if (container) {
    const bp = container.includes(":") ? container.split(":")[0] : null;
    return base("Container", [container], {
      props: bp ? [["fluid", gridKey(bp)]] : [],
      bools: container === "container-fluid" ? ["fluid"] : [],
      asChild,
    });
  }
  return null;
}

// ---------------------------------------------------------------------------
// Composite components: parts whose props come from attributes, styles, siblings or
// children, or whose usage differs from the markup's structure.
// ---------------------------------------------------------------------------

interface MapContext {
  el: El;
  parent: El | null;
  cls: string[];
  has: (c: string) => boolean;
  parentHas: (c: string) => boolean;
  base: (comp: string, consumed: string[], extra?: Partial<Mapped>) => Mapped;
}

/** Children without the matching elements (and the whitespace line before each). */
function dropChildren(children: Node[], pred: (el: El) => boolean): Node[] {
  const hit = (n?: Node) => Boolean(n && isEl(n) && pred(n));
  return children.filter((n, i) => !hit(n) && !(n.type === "text" && !n.value.trim() && hit(children[i + 1])));
}

/** Takes one declaration out of an inline style: its value and the rest. */
function takeStyle(style: string, prop: string): { value?: string; rest: string } {
  const re = new RegExp(`(?:^|;)\\s*${prop.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}:\\s*([^;]+);?`);
  const m = style.match(re);
  if (!m) return { rest: style };
  const rest = (style.slice(0, m.index) + (m.index ? ";" : "") + style.slice(m.index! + m[0].length)).replace(/^;\s*|;\s*$/g, "").trim();
  return { value: m[1].trim(), rest };
}
const styleAttr = (style: string): Attr[] => (style ? [["style", style]] : []);
/** "12px" / "200ms" -> "12". */
const num = (v: string) => v.replace(/(px|ms)$/, "");

function mapComposite({ el, parent, cls, has, parentHas, base }: MapContext): Mapped | null {
  const tag = el.tag;

  // ----- Resizable handle: the grip child means withHandle; orientation comes from the group.
  if (has("resizable-handle")) {
    const grip = childEls(el).some((c) => classesOf(c).includes("resizable-handle-grip"));
    return base("ResizableHandle", ["resizable-handle"], {
      bools: grip ? ["withHandle"] : [],
      attrs: without(el.attrs, "role", "tabindex", "aria-orientation"),
      children: [],
    });
  }

  // ----- Trace line: with a status, the component renders the visually hidden status text.
  if (tag === "span" && has("trace-line")) {
    const status = has("trace-line-running") ? "running" : has("trace-line-error") ? "error" : has("trace-line-pending") ? "pending" : null;
    return base("TraceLine", ["trace-line", "trace-line-running", "trace-line-error", "trace-line-pending"], {
      props: status ? [["status", status]] : [],
      attrs: without(el.attrs, "data-status"),
      children: status ? dropChildren(el.children, (c) => classesOf(c).includes("visually-hidden")) : el.children,
    });
  }

  // ----- Code Block ----------------------------------------------------------
  if (tag === "pre" && has("code-block-content")) {
    const code = childEls(el).find((c) => c.tag === "code");
    const inner = code ? code.children : el.children;
    const lines = inner.some((n) => isEl(n) && classesOf(n).includes("code-block-line"));
    const numbered = has("code-block-numbered");
    let style = attr(el, "style") ?? "";
    const counter = takeStyle(style, "counter-reset");
    const start = numbered ? counter.value?.match(/^line\s+(-?\d+)$/) : null;
    if (start) style = takeStyle(counter.rest, "--code-block-gutter").rest;
    return base("CodeBlockContent", ["code-block-content", "code-block-numbered", "code-block-wrap"], {
      bools: [...(numbered ? ["lineNumbers"] : []), ...(has("code-block-wrap") ? ["wrap"] : [])],
      exprProps: start ? [["startLine", String(Number(start[1]) + 1)]] : [],
      attrs: [...without(el.attrs, "dir", "tabindex", "style"), ...styleAttr(style)],
      children: lines ? inner : [],
      codeText: lines ? undefined : decode(inner.map((n) => (n.type === "text" ? n.value : "")).join("")),
    });
  }
  if (tag === "button" && hasAttr(el, "data-code-block-copy")) {
    return base("CodeBlockCopyButton", cls, { attrs: without(el.attrs, "type", "aria-label", "data-code-block-copy"), children: [] });
  }

  // ----- Accordion: items get values item-1, item-2 … (the HTML has none) ---------
  if (tag === "div" && has("accordion")) {
    const items = childEls(el).filter((c) => c.tag === "details");
    const names = items.map((i) => attr(i, "name"));
    const single = items.length > 0 && names.every((n) => n && n === names[0]);
    const open = items.flatMap((it, i) => (hasAttr(it, "open") ? [`item-${i + 1}`] : []));
    const props: [string, string][] = [["type", single ? "single" : "multiple"]];
    if (single && open.length) props.push(["defaultValue", open[0]]);
    const exprProps: [string, string][] = !single && open.length ? [["defaultValue", `[${open.map((v) => `'${v}'`).join(", ")}]`]] : [];
    return base("Accordion", ["accordion"], {
      props, exprProps,
      bools: single ? ["collapsible"] : [],
    });
  }
  if (tag === "details" && has("accordion-item")) {
    const index = parent ? childEls(parent).filter((c) => c.tag === "details").indexOf(el) : 0;
    const summary = childEls(el).find((c) => c.tag === "summary");
    return base("AccordionItem", ["accordion-item"], {
      props: [["value", `item-${index + 1}`]],
      attrs: without(el.attrs, "name", "open"),
      bools: summary && attr(summary, "aria-disabled") === "true" ? ["disabled"] : [],
    });
  }
  if (tag === "summary" && has("accordion-header")) {
    return base("AccordionTrigger", ["accordion-header"], {
      attrs: without(el.attrs, "aria-disabled", "tabindex"),
      children: dropChildren(el.children, (c) => classesOf(c).includes("accordion-icon")),
    });
  }

  // ----- Collapsible -------------------------------------------------------------
  if (tag === "div" && has("collapsible") && !has("trace-collapsible")) {
    const open = childEls(el).some((c) => classesOf(c).includes("collapse") && classesOf(c).includes("show"));
    return base("Collapsible", ["collapsible"], { bools: open ? ["defaultOpen"] : [] });
  }

  // ----- Calendar / Date Picker (Bootstrap Datepicker) ----------------------------
  const datepickerAttrs = [
    "data-bs-toggle", "data-bs-inline", "data-bs-selection-mode", "data-bs-selected-dates",
    "data-bs-display-months-count", "data-bs-date-min", "data-bs-date-max", "data-bs-first-weekday", "data-bs-locale",
  ] as const;
  const datepickerProps = (node: El) => {
    const modeAttr = attr(node, "data-bs-selection-mode");
    const mode = modeAttr === "multiple-ranged" ? "range" : modeAttr === "multiple" ? "multiple" : null;
    const months = attr(node, "data-bs-display-months-count");
    const selected = attr(node, "data-bs-selected-dates");
    const props: [string, string][] = [];
    const exprProps: [string, string][] = [];
    if (mode) props.push(["mode", mode]);
    if (months) exprProps.push(["numberOfMonths", months]);
    if (selected) {
      try {
        const dates = JSON.parse(selected) as unknown;
        if (Array.isArray(dates) && dates.every((d) => typeof d === "string")) {
          exprProps.push(["defaultSelected", JSON.stringify(dates)]);
        }
      } catch { /* keep raw attr out of usage */ }
    }
    for (const [a, p] of [["data-bs-date-min", "dateMin"], ["data-bs-date-max", "dateMax"], ["data-bs-first-weekday", "firstWeekday"], ["data-bs-locale", "locale"]] as const) {
      const v = attr(node, a);
      if (v != null) (a === "data-bs-first-weekday" ? exprProps : props).push([p, v]);
    }
    return { props, exprProps, attrs: without(node.attrs, ...datepickerAttrs) };
  };
  if (has("calendar") && attr(el, "data-bs-toggle") === "datepicker") {
    const { props, exprProps, attrs } = datepickerProps(el);
    return base("Calendar", ["calendar"], { props, exprProps, attrs, children: [] });
  }
  if (tag === "input" && has("date-picker")) {
    const { props, exprProps, attrs } = datepickerProps(el);
    return base("DatePicker", ["form-control", "date-picker"], {
      props, exprProps,
      attrs: attrs.filter(([n]) => !["type", "role", "aria-haspopup", "aria-expanded"].includes(n)),
      children: [],
    });
  }
  if (tag === "button" && has("date-picker-trigger")) {
    const { props, exprProps, attrs } = datepickerProps(el);
    return base("DatePickerTrigger", ["btn", "btn-outline", "date-picker-trigger"], {
      props, exprProps,
      attrs: attrs.filter(([n]) => n !== "type" && n !== "aria-haspopup"),
      children: [],
    });
  }

  // ----- Command -----------------------------------------------------------------
  if (tag === "dialog" && has("command-dialog")) {
    const kids = childEls(el);
    const command = kids.find((c) => classesOf(c).includes("command"));
    const children = command ? command.children : el.children.filter((n) => !(isEl(n) && (classesOf(n).includes("dialog-header") || classesOf(n).includes("btn-close"))));
    return base("CommandDialog", ["dialog", "command-dialog"], {
      attrs: without(el.attrs, "id", "aria-labelledby", "aria-describedby"),
      children,
    });
  }
  if (has("command-input-wrapper")) {
    const input = childEls(el).find((c) => c.tag === "input" && classesOf(c).includes("command-input"));
    const attrs = input ? without(input.attrs, "type", "autocomplete") : without(el.attrs);
    return base("CommandInput", ["command-input-wrapper", "command-input"], {
      attrs,
      children: [],
    });
  }
  if (has("command-group")) {
    const heading = childEls(el).find((c) => classesOf(c).includes("command-group-heading"));
    const headingText = heading ? heading.children.map((n) => (n.type === "text" ? n.value : "")).join("").trim() : "";
    return base("CommandGroup", ["command-group"], {
      props: headingText ? [["heading", headingText]] : [],
      attrs: without(el.attrs, "role", "aria-labelledby"),
      children: el.children.filter((n) => !(isEl(n) && classesOf(n).includes("command-group-heading"))),
    });
  }

  // ----- Trace collapsible (details/summary or Collapsible classes) --------------
  if ((tag === "details" || tag === "div") && has("trace-collapsible")) {
    const open = hasAttr(el, "open") || childEls(el).some((c) => classesOf(c).includes("collapse") && classesOf(c).includes("show"));
    return base("TraceCollapsible", ["trace-collapsible", "collapsible"], {
      bools: open ? ["defaultOpen"] : [],
      attrs: without(el.attrs, "open"),
    });
  }
  if (tag === "summary" && has("trace-collapsible-trigger")) {
    return base("TraceCollapsibleTrigger", ["trace-collapsible-trigger"], {
      children: dropChildren(el.children, (c) => classesOf(c).includes("collapsible-icon") || classesOf(c).includes("trace-icon") && classesOf(c).includes("collapsible-icon")),
    });
  }

  // ----- Carousel ----------------------------------------------------------------
  if (tag === "div" && has("carousel")) {
    const opts = [...(attr(el, "data-bs-ends") !== "stop" ? ["loop: true"] : []), ...(has("carousel-center") ? ["align: 'center'"] : [])];
    const autoplay = attr(el, "data-bs-autoplay") === "true";
    const interval = attr(el, "data-bs-interval");
    return base("Carousel", ["carousel", "carousel-center"], {
      exprProps: [...(opts.length ? [["opts", `{ ${opts.join(", ")} }`] as [string, string]] : []), ...(autoplay && interval ? [["autoplay", interval] as [string, string]] : [])],
      bools: autoplay && !interval ? ["autoplay"] : [],
      attrs: without(el.attrs, "id", "role", "aria-roledescription", "data-bs-ends", "data-bs-autoplay", "data-bs-interval", ...(attr(el, "aria-label") === "Carousel" ? ["aria-label"] : [])),
    });
  }

  // ----- Input OTP: one <input>; the slots are generated from maxlength / data-bs-groups ---
  if (has("otp") && hasAttr(el, "data-bs-otp")) {
    const input = childEls(el).find((c) => c.tag === "input");
    const length = Number((input && attr(input, "maxlength")) ?? 6);
    let groups = [length];
    try {
      const g: unknown = JSON.parse(attr(el, "data-bs-groups") ?? "null");
      if (Array.isArray(g) && g.every((n) => typeof n === "number")) groups = g;
    } catch { /* keep one group */ }
    const type = attr(el, "data-bs-type");
    const pattern = type ? OTP_PATTERNS[type] : undefined;
    const size = has("otp-sm") ? "sm" : has("otp-lg") ? "lg" : null;
    const value = input ? attr(input, "value") : null;
    const inputAttrs = input ? input.attrs.filter(([n]) => !["type", "class", "autocomplete", "maxlength", "value"].includes(n)) : [];
    const ind = indentOf(el);
    const slots = (used: Set<string>) => {
      const [group, slot, sep] = ["InputOTPGroup", (i: number) => `<InputOTPSlot index={${i}} />`, "<InputOTPSeparator />"];
      used.add("InputOTPGroup");
      used.add("InputOTPSlot");
      if (groups.length > 1) used.add("InputOTPSeparator");
      let i = 0;
      const parts = groups.map((g) => `${ind}  <${group}>\n${Array.from({ length: g }, () => `${ind}    ${slot(i++)}`).join("\n")}\n${ind}  </${group}>`);
      return `\n${parts.join(`\n${ind}  ${sep}\n`)}\n${ind}`;
    };
    return base("InputOTP", ["otp", "otp-sm", "otp-lg"], {
      props: [...(size ? [["size", size] as [string, string]] : []), ...(value != null ? [["defaultValue", value] as [string, string]] : [])],
      exprProps: [["maxLength", String(length)], ...(pattern ? [["pattern", pattern] as [string, string]] : [])],
      attrs: [...without(el.attrs, "data-bs-otp", "data-bs-groups", "data-bs-type"), ...inputAttrs],
      uses: pattern ? [pattern] : [],
      rawChildren: slots,
    });
  }

  // ----- Password Strength (Bootstrap Strength): segments are built in; a set level is a fixed value ---
  if ((has("strength") || has("strength-bar")) && hasAttr(el, "data-bs-strength")) {
    const level = attr(el, "data-bs-strength");
    const input = attr(el, "data-bs-input");
    const minLength = attr(el, "data-bs-min-length");
    const props: [string, string][] = [];
    if (has("strength-bar")) props.push(["variant", "bar"]);
    if (level) props.push(["value", level]);
    if (input) props.push(["input", input]);
    return base("PasswordStrength", ["strength", "strength-bar"], {
      props,
      exprProps: minLength ? [["minLength", minLength]] : [],
      attrs: without(el.attrs, "data-bs-strength", "data-bs-input", "data-bs-min-length"),
      children: [],
    });
  }

  // ----- Stepper: value = the .active run (+1 when the last step is complete); steps by position ----
  if (tag === "ol" && has("stepper")) {
    const items = childEls(el).filter((c) => classesOf(c).includes("stepper-item"));
    const reached = items.filter((c) => classesOf(c).includes("active")).length;
    const last = items[items.length - 1];
    const allDone = reached > 0 && reached === items.length && last && attr(last, "data-state") === "complete";
    return base("Stepper", ["stepper", "stepper-horizontal"], {
      props: has("stepper-horizontal") ? [["orientation", "horizontal"]] : [],
      exprProps: reached ? [["value", String(allDone ? reached + 1 : reached)]] : [],
    });
  }
  if (tag === "li" && has("stepper-item")) {
    const index = parent ? childEls(parent).filter((c) => classesOf(c).includes("stepper-item")).indexOf(el) : 0;
    return base("StepperItem", ["stepper-item", "active"], {
      exprProps: [["step", String(index + 1)]],
      attrs: without(el.attrs, "data-state", "aria-current"),
    });
  }
  if (has("stepper-indicator")) {
    // The number and the check icon are built in; anything else (a custom icon) stays.
    const builtIn = el.children.every((n) =>
      n.type === "text"
        ? /^\s*\d*\s*$/.test(n.value)
        : isEl(n) && n.tag === "svg" && findAll(n.children, (p) => p.tag === "path" && attr(p, "d") === "M20 6 9 17l-5-5").length > 0,
    );
    return base("StepperIndicator", ["stepper-indicator"], { attrs: without(el.attrs, "aria-hidden"), children: builtIn ? [] : el.children });
  }

  // ----- Select / Combobox (Bootstrap's combobox: .menu / .menu-item options) -------------
  if (tag === "div" && has("select")) {
    const fam = selectFamily(el);
    const trigger = findAll(el.children, (c) => classesOf(c).includes("combobox-toggle"))[0];
    const name = trigger ? attr(trigger, "data-bs-name") : null;
    const valueEl = trigger ? findAll(trigger.children, (c) => classesOf(c).includes("combobox-value"))[0] : undefined;
    const selected = valueEl && !classesOf(valueEl).includes("combobox-placeholder")
      ? findAll(el.children, (c) => attr(c, "role") === "option" && (classesOf(c).includes("selected") || attr(c, "aria-selected") === "true"))[0]
      : undefined;
    const value = selected ? attr(selected, "data-bs-value") : null;
    const props: [string, string][] = [...(name ? [["name", name] as [string, string]] : []), ...(value != null ? [["defaultValue", value] as [string, string]] : [])];
    return base(fam, ["select"], { props });
  }
  if (tag === "button" && has("combobox-toggle")) {
    const combo = has("combobox-trigger");
    return base(combo ? "ComboboxTrigger" : "SelectTrigger", ["form-control", "form-control-sm", "combobox-toggle", "select-trigger", "combobox-trigger", "btn", "btn-outline", "btn-sm"], {
      props: has("form-control-sm") || has("btn-sm") ? [["size", "sm"]] : [],
      attrs: without(el.attrs, "type", "data-bs-toggle", "data-bs-placeholder", "role", "aria-haspopup", "aria-expanded", "data-bs-name"),
      children: dropChildren(el.children, (c) => classesOf(c).includes("combobox-caret")),
    });
  }
  if (has("combobox-value")) {
    const placeholder = has("combobox-placeholder") ? decode(el.children.map((n) => (n.type === "text" ? n.value : "")).join("").trim()) : null;
    return base(`${selectFamily(el)}Value`, ["combobox-value", "combobox-placeholder"], {
      props: placeholder ? [["placeholder", placeholder.replace(/"/g, "&quot;")]] : [],
      children: [],
    });
  }
  if (tag === "div" && has("select-content")) {
    return base(`${selectFamily(el)}Content`, ["menu", "select-content", "combobox-content"], { attrs: without(el.attrs, "role") });
  }
  if (has("combobox-search")) {
    const input = childEls(el).find((c) => c.tag === "input");
    const inputAttrs = input ? input.attrs.filter(([n]) => !["type", "class", "autocomplete"].includes(n)) : [];
    return base("ComboboxInput", ["combobox-search"], {
      attrs: [...without(el.attrs), ...inputAttrs],
      children: [],
    });
  }
  if (has("combobox-no-results")) return base("ComboboxEmpty", ["combobox-no-results", "d-none"]);
  if (has("combobox-list")) return base("ComboboxList", ["combobox-list"], { attrs: without(el.attrs, "role") });
  if (has("combobox-control")) {
    const props: [string, string][] = [];
    const name = attr(el, "data-bs-name");
    if (name) props.push(["name", name]);
    return base("ComboboxControl", ["combobox-control"], {
      props,
      bools: [
        ...(attr(el, "data-bs-multiple") === "true" ? ["multiple"] : []),
        ...(attr(el, "data-bs-allow-custom") === "true" ? ["allowCustom"] : []),
      ],
      attrs: without(el.attrs, "data-bs-toggle", "data-bs-name", "data-bs-multiple", "data-bs-allow-custom"),
    });
  }
  if (el.tag === "input" && has("combobox-input") && (has("form-ghost") || parentHas("combobox-control"))) {
    return base("ComboboxControlInput", ["form-ghost", "combobox-input"], {
      attrs: without(el.attrs, "type", "autocomplete"),
      children: [],
    });
  }
  if (tag === "div" && isControlList(el)) return base("ComboboxControlList", ["menu"], { attrs: without(el.attrs, "role") });
  if (tag === "button" && has("menu-item") && isControlList(parent)) {
    return base("ComboboxControlItem", ["menu-item", "selected"], {
      props: [["value", attr(el, "data-bs-value") ?? ""]],
      bools: has("selected") ? ["selected"] : [],
      attrs: without(el.attrs, "type", "role", "aria-selected", "data-bs-value"),
    });
  }
  if (has("select-group")) return base(`${selectFamily(el)}Group`, ["select-group"], { attrs: without(el.attrs, "role", "aria-labelledby") });
  if (has("menu-header") && hasAncestor(el, "select-content")) return base(`${selectFamily(el)}Label`, ["menu-header"], { attrs: without(el.attrs, "id") });
  if (tag === "hr" && has("menu-divider") && hasAncestor(el, "select-content")) return base(`${selectFamily(el)}Separator`, ["menu-divider"], { attrs: without(el.attrs, "role") });
  if (tag === "button" && has("menu-item") && attr(el, "role") === "option") {
    return base(`${selectFamily(el)}Item`, ["menu-item", "selected"], {
      props: [["value", attr(el, "data-bs-value") ?? ""]],
      attrs: without(el.attrs, "type", "role", "aria-selected", "data-bs-value"),
      children: dropChildren(el.children, (c) => classesOf(c).includes("menu-item-check")),
    });
  }

  // ----- Menus: Dropdown Menu, Context Menu, Menubar ---------------------------------
  if (has("dropdown-menu")) return base(menuPart("DropdownMenu", ""), ["dropdown-menu"]);
  if (has("context-menu")) {
    // The root renders the hidden anchor the menu opens from.
    return base(menuPart("ContextMenu", ""), ["context-menu"], { children: dropChildren(el.children, (c) => classesOf(c).includes("context-menu-anchor")) });
  }
  if (has("context-menu-trigger")) return base(menuPart("ContextMenu", "Trigger"), ["context-menu-trigger"], { attrs: without(el.attrs, "tabindex", "aria-keyshortcuts", ...(attr(el, "role") === "group" ? ["role"] : [])) });
  if (has("menubar")) return base(menuPart("Menubar", ""), ["menubar"]);
  if (has("menubar-menu")) return base(menuPart("Menubar", "Menu"), ["menubar-menu"]);
  if (tag === "button" && has("menubar-trigger")) {
    const builtIn = ["data-bs-toggle", "aria-haspopup", "aria-expanded", ...(attr(el, "data-bs-offset") === "-4,8" ? ["data-bs-offset"] : [])];
    return base(menuPart("Menubar", "Trigger"), ["menubar-trigger"], { attrs: without(el.attrs, "type", ...builtIn) });
  }
  if (tag === "div" && has("menu")) {
    return base(menuPart(menuPrefix(el), parentHas("submenu") ? "SubContent" : "Content"), ["menu"], { attrs: without(el.attrs, "role") });
  }
  if (has("menu-header")) {
    return base(menuPart(menuPrefix(el), "Label"), ["menu-header", "menu-item-inset"], { bools: has("menu-item-inset") ? ["inset"] : [] });
  }
  if (has("submenu")) return base(menuPart(menuPrefix(el), "Sub"), ["submenu"]);
  if (tag === "span" && has("menu-shortcut")) return base(menuPart(menuPrefix(el), "Shortcut"), ["menu-shortcut"]);
  if (tag === "hr" && has("menu-divider")) return base(menuPart(menuPrefix(el), "Separator"), ["menu-divider"]);
  if ((tag === "button" || tag === "a") && has("menu-item")) {
    const prefix = menuPrefix(el);
    const role = attr(el, "role");
    const inset = has("menu-item-inset") ? ["inset"] : [];
    const drop = ["role", "aria-checked", ...(role === "menuitemradio" ? ["value"] : [])];
    const common = {
      attrs: without(el.attrs, "type", ...drop),
      children: dropChildren(el.children, (c) => classesOf(c).includes("menu-item-indicator")),
    };
    const consumed = ["menu-item", "menu-item-inset", "theme-danger"];
    if (parentHas("submenu") && parent && childEls(parent)[0] === el) {
      return base(menuPart(prefix, "SubTrigger"), consumed, { ...common, bools: inset });
    }
    if (role === "menuitemcheckbox") {
      const checked = attr(el, "aria-checked") === "true";
      return base(menuPart(prefix, "CheckboxItem"), consumed, { ...common, checked });
    }
    if (role === "menuitemradio") {
      return base(menuPart(prefix, "RadioItem"), consumed, { ...common, props: [["value", attr(el, "value") ?? ""]] });
    }
    return base(menuPart(prefix, "Item"), consumed, {
      ...common,
      props: has("theme-danger") ? [["variant", "destructive"]] : [],
      bools: inset,
      asChild: tag === "a",
    });
  }

  // ----- Navigation Menu ---------------------------------------------------------------
  if (tag === "button" && has("navigation-menu-trigger")) {
    const builtIn = ["data-bs-toggle", "aria-expanded", ...(attr(el, "data-bs-offset") === "0,6" ? ["data-bs-offset"] : [])];
    return base("NavigationMenuTrigger", ["navigation-menu-trigger"], {
      attrs: without(el.attrs, "type", ...builtIn),
      children: dropChildren(el.children, (c) => c.tag === "svg"),
    });
  }
  if (tag === "a" && has("navigation-menu-link")) {
    const trigger = has("navigation-menu-trigger");
    const others = cls.filter((c) => !["navigation-menu-link", "navigation-menu-trigger", "active"].includes(c)).join(" ");
    return base("NavigationMenuLink", ["navigation-menu-link", "navigation-menu-trigger", "active", ...(trigger ? cls : [])], {
      bools: has("active") ? ["active"] : [],
      attrs: without(el.attrs, ...(has("active") ? ["aria-current"] : [])),
      exprProps: trigger ? [["className", `navigationMenuTriggerStyle(${others ? `{ className: '${others}' }` : ""})`]] : [],
      uses: trigger ? ["navigationMenuTriggerStyle"] : [],
    });
  }

  // ----- Popover / Hover Card -------------------------------------------------------------
  if (tag === "div" && has("hover-card")) {
    let style = attr(el, "style") ?? "";
    const exprProps: [string, string][] = [];
    for (const [v, prop] of [["--sb-hover-card-open-delay", "openDelay"], ["--sb-hover-card-close-delay", "closeDelay"]]) {
      const t = takeStyle(style, v);
      if (t.value) exprProps.push([prop, num(t.value)]);
      style = t.rest;
    }
    return base("HoverCard", ["hover-card"], { exprProps, attrs: [...without(el.attrs, "style"), ...styleAttr(style)] });
  }
  const contentOf = (comp: string, consumed: string[], offsetVar: string, builtIn: string[] = []) => {
    const t = takeStyle(attr(el, "style") ?? "", offsetVar);
    const side = attr(el, "data-side");
    const align = attr(el, "data-align");
    return base(comp, consumed, {
      props: [...(side ? [["side", side] as [string, string]] : []), ...(align ? [["align", align] as [string, string]] : [])],
      exprProps: t.value ? [["sideOffset", num(t.value)]] : [],
      attrs: [...without(el.attrs, "id", "popover", "data-side", "data-align", "style", ...builtIn), ...styleAttr(t.rest)],
    });
  };
  if (tag === "div" && has("hover-card-content")) return contentOf("HoverCardContent", ["popover", "hover-card-content"], "--sb-hover-card-offset");
  if (tag === "div" && has("popover") && hasAttr(el, "popover")) return contentOf("PopoverContent", ["popover"], "--sb-popover-offset", ["role"]);

  // ----- Toast -----------------------------------------------------------------------------
  if (has("toast-container")) {
    return base("Toaster", ["toast-container", "toast-container-stacked"], {
      props: [["position", attr(el, "data-position") ?? "static"]],
      bools: has("toast-container-stacked") ? [] : ["expand"],
      attrs: without(el.attrs, "aria-label", "data-position", "aria-live", "aria-relevant"),
    });
  }
  if (has("toast")) {
    const variant = has("theme-success") ? "success" : has("theme-info") ? "info" : has("theme-warning") ? "warning" : has("theme-danger") ? "error" : null;
    return base("Toast", ["toast", "show", "theme-success", "theme-info", "theme-warning", "theme-danger"], {
      props: variant ? [["variant", variant]] : [],
      exprProps: has("show") ? [] : [["open", "false"]],
      attrs: without(el.attrs, "role", "aria-live", "aria-atomic"),
    });
  }

  // ----- Tabs -------------------------------------------------------------------------------
  if (has("tabs")) {
    const active = findAll(el.children, (c) => classesOf(c).includes("nav-link") && classesOf(c).includes("active"))[0];
    const value = active ? attr(active, "data-value") : null;
    const props: [string, string][] = [...(value ? [["defaultValue", value] as [string, string]] : []), ...(has("tabs-vertical") ? [["orientation", "vertical"] as [string, string]] : [])];
    return base("Tabs", ["tabs", "tabs-vertical"], { props });
  }
  if (tag === "button" && has("nav-link") && parentHas("tabs-list")) {
    return base("TabsTrigger", ["nav-link", "active"], {
      props: [["value", attr(el, "data-value") ?? ""]],
      attrs: el.attrs.filter(([n]) => n === "disabled"),
    });
  }

  // ----- Navbar -----------------------------------------------------------------------------
  // The .container-fluid inside is built into <Navbar>: its content moves up one level.
  if (tag === "nav" && has("navbar")) {
    const container = childEls(el).find((c) => classesOf(c).includes("container-fluid"));
    const bp = cls.find((c) => /^(sm|md|lg|xl|2xl):navbar-expand$/.test(c));
    const expand = has("navbar-expand") ? "always" : bp ? bp.split(":")[0] : "never";
    return base("Navbar", ["navbar", "navbar-expand", "navbar-sticky", ...(bp ? [bp] : [])], {
      props: expand === "md" ? [] : [["expand", expand]],
      bools: has("navbar-sticky") ? ["sticky"] : [],
      children: container ? container.children : el.children,
      rawChildren: container ? (used) => serialize(container.children, used, container).replace(/\n {2}/g, "\n") : undefined,
    });
  }
  // The menu icon, drawer target and label are built in.
  if (tag === "button" && has("navbar-toggler")) {
    return base("NavbarToggle", ["btn", "btn-text", "btn-icon", "navbar-toggler"], {
      attrs: without(el.attrs, "type", "data-bs-toggle", "data-bs-target", "aria-controls", "aria-haspopup", "aria-label"),
      children: [],
    });
  }
  // The drawer header (its title becomes `heading`), body wrapper and close X are built in.
  if (tag === "dialog" && has("navbar-content")) {
    const body = childEls(el).find((c) => classesOf(c).includes("drawer-body"));
    const title = findAll(el.children, (c) => classesOf(c).includes("drawer-title"))[0];
    const heading = title ? decode(title.children.map((n) => (n.type === "text" ? n.value : "")).join("").trim()) : "Menu";
    const props: [string, string][] = [];
    if (has("drawer-end")) props.push(["side", "right"]);
    if (heading !== "Menu") props.push(["heading", heading]);
    return base("NavbarContent", ["drawer", "drawer-start", "drawer-end", "navbar-content"], {
      props,
      attrs: without(el.attrs, "id", "aria-labelledby"),
      children: body ? body.children : [],
      rawChildren: body ? (used) => serialize(body.children, used, body).replace(/\n {2}/g, "\n") : undefined,
    });
  }

  // ----- Nav Overflow -------------------------------------------------------------------------
  // The <ul class="nav"> and the More item are built in; the toggle's text becomes moreLabel.
  if (has("nav-overflow")) {
    const list = childEls(el).find((c) => classesOf(c).includes("nav"));
    const isMore = (c: El) => classesOf(c).includes("nav-overflow-item");
    const more = list ? childEls(list).find(isMore) : undefined;
    const toggle = more ? childEls(more).find((c) => classesOf(c).includes("nav-overflow-toggle")) : undefined;
    const label = toggle ? decode(toggle.children.map((n) => (n.type === "text" ? n.value : "")).join("").trim()) : "More";
    const threshold = attr(el, "data-bs-threshold");
    const below = attr(el, "data-bs-collapse-below");
    const items = list ? dropChildren(list.children, isMore) : el.children;
    return base("NavOverflow", ["nav-overflow"], {
      props: [...(label && label !== "More" ? [["moreLabel", label] as [string, string]] : []), ...(below ? [["collapseBelow", below] as [string, string]] : [])],
      exprProps: threshold ? [["threshold", threshold]] : [],
      attrs: without(el.attrs, "data-bs-toggle", "data-bs-threshold", "data-bs-collapse-below"),
      children: items,
      rawChildren: list ? (used) => serialize(items, used, list).replace(/\n {2}/g, "\n") : undefined,
    });
  }

  // ----- Scrollspy ----------------------------------------------------------------------------
  // The element that scrolls (data-bs-spy="scroll", data-bs-target="#this-nav") becomes `container`.
  // The nav keeps its id, so Bootstrap's data API and the component share one ScrollSpy.
  if (tag === "nav" && has("scrollspy")) {
    const id = attr(el, "id");
    let top: El = el;
    for (let p = PARENT.get(el); p; p = PARENT.get(p)) top = p;
    const spied = id ? findAll([top], (c) => attr(c, "data-bs-spy") === "scroll" && attr(c, "data-bs-target") === `#${id}`)[0] : undefined;
    const container = spied ? attr(spied, "id") : null;
    const topMargin = spied ? attr(spied, "data-bs-top-margin") : null;
    return base("Scrollspy", ["nav", "scrollspy"], {
      props: [...(container ? [["container", `#${container}`] as [string, string]] : []), ...(topMargin ? [["topMargin", topMargin] as [string, string]] : [])],
      bools: spied && attr(spied, "data-bs-smooth-scroll") === "true" ? ["smoothScroll"] : [],
    });
  }
  if (tag === "a" && has("scrollspy-link")) {
    const depth = attr(el, "data-depth");
    return base("ScrollspyLink", ["nav-link", "scrollspy-link"], {
      exprProps: depth ? [["depth", depth]] : [],
      attrs: without(el.attrs, "data-depth"),
    });
  }

  // ----- Sidebar ----------------------------------------------------------------------------
  if (tag === "dialog" && has("sidebar")) {
    const inner = childEls(el).find((c) => classesOf(c).includes("sidebar-inner"));
    const props: [string, string][] = [];
    for (const [a, prop, dflt] of [["data-collapsible", "collapsible", "offcanvas"], ["data-variant", "variant", "sidebar"], ["data-side", "side", "left"]]) {
      const v = attr(el, a);
      if (v && v !== dflt) props.push([prop, v]);
    }
    return base("Sidebar", ["sidebar", "md:drawer", "drawer-start", "drawer-end"], {
      props,
      attrs: without(el.attrs, "id", "aria-label", "data-state", "data-collapsible", "data-variant", "data-side", "data-bs-attribute", "data-bs-value"),
      children: inner ? inner.children : el.children,
      // The inner wrapper is built in: its content moves up one level.
      rawChildren: inner ? (used) => serialize(inner.children, used, inner).replace(/\n {2}/g, "\n") : undefined,
    });
  }
  if (has("sidebar-trigger")) return base("SidebarTrigger", ["sidebar-trigger"], { children: [] });
  if (has("sidebar-menu-button")) {
    const title = attr(el, "data-bs-toggle") === "tooltip" ? attr(el, "data-bs-title") : null;
    const size = has("sidebar-menu-button-sm") ? "sm" : has("sidebar-menu-button-lg") ? "lg" : null;
    return base("SidebarMenuButton", ["sidebar-menu-button", "sidebar-menu-button-sm", "sidebar-menu-button-lg", "sidebar-menu-button-outline", "active"], {
      props: [...(has("sidebar-menu-button-outline") ? [["variant", "outline"] as [string, string]] : []), ...(size ? [["size", size] as [string, string]] : []), ...(title ? [["tooltip", title] as [string, string]] : [])],
      bools: has("active") ? ["isActive"] : [],
      attrs: without(el.attrs, "data-bs-toggle", "data-bs-title", "data-bs-placement", "data-bs-custom-class"),
      asChild: tag === "a",
    });
  }
  if (has("sidebar-menu-skeleton")) {
    const icon = childEls(el).some((c) => classesOf(c).includes("sidebar-menu-skeleton-icon"));
    return base("SidebarMenuSkeleton", ["sidebar-menu-skeleton"], { bools: icon ? ["showIcon"] : [], children: [] });
  }
  return null;
}

// ---------------------------------------------------------------------------
// Serializers
// ---------------------------------------------------------------------------

const JSX_ATTRS: Record<string, string> = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", readonly: "readOnly", autocomplete: "autoComplete",
  autofocus: "autoFocus", maxlength: "maxLength", minlength: "minLength", crossorigin: "crossOrigin",
  colspan: "colSpan", rowspan: "rowSpan", inputmode: "inputMode", spellcheck: "spellCheck",
  "stroke-width": "strokeWidth", "stroke-linecap": "strokeLinecap", "stroke-linejoin": "strokeLinejoin",
  "fill-rule": "fillRule", "clip-rule": "clipRule",
};

/** React props typed as numbers: colSpan={3}, not colSpan="3". */
const JSX_NUMERIC = new Set(["colSpan", "rowSpan", "tabIndex", "maxLength", "minLength", "rows", "cols", "span", "start"]);

function styleObject(css: string): string {
  const entries = css.split(";").map((d) => d.trim()).filter(Boolean).map((d) => {
    const i = d.indexOf(":");
    const prop = d.slice(0, i).trim();
    // Custom properties keep their name (quoted); the rest are camelCased.
    const key = prop.startsWith("--") ? JSON.stringify(prop) : prop.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    return `${key}: ${JSON.stringify(d.slice(i + 1).trim())}`;
  });
  // Custom properties aren't in React's CSSProperties type (shadcn casts the same way).
  return /(^|;)\s*--/.test(css) ? `{{ ${entries.join(", ")} } as React.CSSProperties}` : `{{ ${entries.join(", ")} }}`;
}

function attrString(attrs: Attr[], formField = false): string {
  const choice = attrs.some(([n, v]) => n === "type" && (v === "radio" || v === "checkbox"));
  return attrs
    .map(([name, value]) => {
      if (name === "style" && value !== null) return ` style=${styleObject(value)}`;
      let n = JSX_ATTRS[name] ?? name;
      if (formField && name === "value" && !choice) n = "defaultValue";
      if (formField && name === "checked") n = "defaultChecked";
      if (value !== null && JSX_NUMERIC.has(n) && /^-?\d+$/.test(value)) return ` ${n}={${value}}`;
      return value === null ? ` ${n}` : ` ${n}="${value}"`;
    })
    .join("");
}

const classAttr = (classes: string[]): Attr[] => (classes.length ? [["class", classes.join(" ")]] : []);

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0" };
/** HTML entities -> characters (for text that moves into a JS string). */
const decode = (s: string) =>
  s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e: string) =>
    e[0] !== "#" ? ENTITIES[e] ?? m : String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)));
/** A JS string literal, preferring plain quotes. */
const jsString = (s: string) => (/^[^"\\\n]*$/.test(s) ? `"${s}"` : /^[^'\\\n]*$/.test(s) ? `'${s}'` : JSON.stringify(s));
/** A JS template literal (keeps line breaks readable). */
const templateLiteral = (s: string) => `\`${s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${")}\``;

/** JSX text can't hold `{`, `}` or `>`: such text becomes a string expression. */
function jsxText(s: string): string {
  if (!/[{}>]/.test(s)) return s;
  // JSX drops whitespace around line breaks anyway, so keep it outside the expression.
  const [, lead, core, trail] = s.includes("\n") ? s.match(/^(\s*)([\s\S]*?)(\s*)$/)! : ["", "", s, ""];
  return `${lead}{${jsString(decode(core))}}${trail}`;
}

/** Leading whitespace of the line a node starts on (from the text before it). */
function indentAt(nodes: Node[], i: number): string {
  const prev = nodes[i - 1];
  return prev && prev.type === "text" ? (prev.value.match(/[^\S\n]*$/)?.[0] ?? "") : "";
}
/** Same, for a parsed element (looked up among its parent's children). */
function indentOf(el: El): string {
  const p = PARENT.get(el);
  return p ? indentAt(p.children, p.children.indexOf(el)) : "";
}

// ---------------------------------------------------------------------------
// Overlays: Bootstrap has no root element. A trigger (`data-bs-toggle` + `data-bs-target`)
// and its target (`<dialog id>`) become one root component (<Dialog>…</Dialog>), and
// triggers / close buttons compose with Button (asChild).
// ---------------------------------------------------------------------------

interface Family {
  root: string;
  module: string;
  trigger: string;
  close: string;
  /** Props on the root, from the target's classes. */
  rootProps?: (target: El) => [string, string][];
}

const FAMILIES: Record<string, Family> = {
  AlertDialog: { root: "AlertDialog", module: "alert-dialog", trigger: "AlertDialogTrigger", close: "AlertDialogCancel" },
  Dialog: { root: "Dialog", module: "dialog", trigger: "DialogTrigger", close: "DialogClose" },
  Sheet: { root: "Sheet", module: "sheet", trigger: "SheetTrigger", close: "SheetClose" },
  Drawer: {
    root: "Drawer", module: "drawer", trigger: "DrawerTrigger", close: "DrawerClose",
    rootProps: (t) => {
      const c = classesOf(t);
      const d = c.includes("drawer-top") ? "top" : c.includes("drawer-start") ? "left" : c.includes("drawer-end") ? "right" : null;
      return d ? [["direction", d]] : [];
    },
  },
};
for (const f of Object.values(FAMILIES)) {
  COMPONENTS[f.root] ??= { module: f.module };
  COMPONENTS[f.trigger] ??= { module: f.module };
  COMPONENTS[f.close] ??= { module: f.module };
}
COMPONENTS.AlertDialogAction ??= { module: "alert-dialog" };

/** Family of an overlay target, from its classes. */
function familyOf(el: El): Family | null {
  const c = classesOf(el);
  if (c.includes("alert-dialog")) return FAMILIES.AlertDialog;
  if (c.includes("sheet")) return FAMILIES.Sheet;
  if (c.includes("drawer")) return FAMILIES.Drawer;
  if (c.includes("dialog")) return FAMILIES.Dialog;
  return null;
}
/** Nearest overlay family around an element (for close buttons and parts). */
function familyAround(el: El): Family | null {
  for (let p = PARENT.get(el); p; p = PARENT.get(p)) {
    if (p.tag === "dialog") return familyOf(p);
  }
  return null;
}

const OVERLAY_TOGGLES = new Set(["dialog", "drawer"]);
/** Synthetic root wrapping trigger + target; carries the family, root props and indentation. */
const OVERLAY = new WeakMap<El, { family: Family; props: [string, string][]; indent: string }>();
/** Triggers and close buttons, with the component they become. */
const COMPOSED = new WeakMap<El, string>();
/** Attributes the overlay components render themselves. */
const OVERLAY_ATTRS = ["data-bs-toggle", "data-bs-target", "data-bs-dismiss", "aria-haspopup", "aria-controls", "aria-expanded", "popovertarget"];
/** Classes the composed trigger parts add themselves. */
const COMPOSED_CLASSES = ["hover-card-trigger"];

function groupOverlays(nodes: Node[]): Node[] {
  const out: Node[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    const toggle = isEl(n) ? attr(n, "data-bs-toggle") : null;
    const target = isEl(n) ? attr(n, "data-bs-target") : null;
    if (isEl(n) && toggle && OVERLAY_TOGGLES.has(toggle) && target?.startsWith("#") && !classesOf(n).includes("navbar-toggler")) {
      let j = i + 1;
      while (j < nodes.length && nodes[j].type === "text" && !(nodes[j] as { value: string }).value.trim()) j++;
      const t = nodes[j];
      const family = t && isEl(t) && attr(t, "id") === target.slice(1) ? familyOf(t) : null;
      if (family && t && isEl(t)) {
        const prev = out[out.length - 1];
        const indent = prev && prev.type === "text" ? (prev.value.match(/[^\S\n]*$/)?.[0] ?? "") : "";
        const root: El = { type: "el", tag: "#overlay", attrs: [], children: nodes.slice(i, j + 1) };
        OVERLAY.set(root, { family, props: family.rootProps?.(t) ?? [], indent });
        COMPOSED.set(n, family.trigger);
        out.push(root);
        i = j;
        continue;
      }
    }
    out.push(n);
  }
  return out;
}

/** Close buttons inside an overlay become its Close part (Alert Dialog: Cancel / Action). */
function closeComponent(node: El): string | null {
  const dismiss = attr(node, "data-bs-dismiss");
  if (!dismiss || !OVERLAY_TOGGLES.has(dismiss) || classesOf(node).includes("btn-close")) return null;
  const family = familyAround(node);
  if (!family || family === FAMILIES.AlertDialog) return null;
  return family.close;
}

/** Trigger-like parts that compose with the element they're on (usually a Button). */
function composedPart(node: El): string | null {
  const toggle = attr(node, "data-bs-toggle");
  const parent = PARENT.get(node);
  if (toggle === "collapse" && hasAncestor(node, "collapsible")) return "CollapsibleTrigger";
  if (toggle === "menu" && parent && classesOf(parent).includes("dropdown-menu")) return "DropdownMenuTrigger";
  if (classesOf(node).includes("hover-card-trigger")) return "HoverCardTrigger";
  return closeComponent(node);
}

/** <XTrigger asChild><Button …>. */
function composed(node: El, comp: string, used: Set<string>, parent: El | null): string {
  used.add(comp);
  const attrs0 = node.attrs.filter(([n]) => !OVERLAY_ATTRS.includes(n)).map(([n, v]): Attr =>
    [n, n === "class" && v ? v.split(/\s+/).filter((c) => !COMPOSED_CLASSES.includes(c)).join(" ") : v]);
  const clean: El = { ...node, attrs: attrs0.filter(([n, v]) => !(n === "class" && !v)) };
  PARENT.set(clean, PARENT.get(node) ?? null);
  const inner = map(clean, parent);
  if (!inner || inner.comp !== "Button") {
    // Not a button: the part renders a <button type="button"> itself, or (asChild) the element.
    const attrs = attrString(node.tag !== "button" ? clean.attrs : without(clean.attrs, "type").concat(clean.attrs.filter(([n]) => n === "class")));
    const children = serialize(clean.children, used, node);
    if (node.tag !== "button") return `<${comp} asChild><${node.tag}${attrs}>${children}</${node.tag}></${comp}>`;
    return `<${comp}${attrs}>${children}</${comp}>`;
  }
  used.add("Button");
  return `<${comp} asChild>${componentElement(inner, used, clean)}</${comp}>`;
}

function overlayRoot(root: El, used: Set<string>, parent: El | null): string {
  const { family, props, indent } = OVERLAY.get(root)!;
  used.add(family.root);
  // The children are the trigger and its target, already grouped: don't group them again.
  const inner = serialize(root.children, used, parent, false).replace(/\n/g, "\n  ");
  const p = props.map(([k, v]) => ` ${k}="${v}"`).join("");
  const tag = family.root;
  return `<${tag}${p}>\n${indent}  ${inner}\n${indent}</${tag}>`;
}

// ---------------------------------------------------------------------------
// Wrappers: components with no element of their own in the markup (a Popover around its
// trigger + content, a radio group around a run of radio items, a DropdownMenu around a
// bare trigger + menu) wrap a run of siblings in a synthetic element.
// ---------------------------------------------------------------------------

const WRAPS = new WeakMap<El, { mapped: Mapped; indent: string }>();

function wrapRun(out: Node[], run: Node[], mapped: Omit<Mapped, "children" | "attrs" | "classes" | "asChild" | "checked">): El {
  const prev = out[out.length - 1];
  const indent = prev && prev.type === "text" ? (prev.value.match(/[^\S\n]*$/)?.[0] ?? "") : "";
  const root: El = { type: "el", tag: "#wrap", attrs: [], children: run };
  const first = run.find(isEl);
  PARENT.set(root, first ? PARENT.get(first) ?? null : null);
  WRAPS.set(root, { mapped: { attrs: [], classes: [], children: [], asChild: false, checked: false, ...mapped }, indent });
  return root;
}

/** Index of the next element after i, skipping whitespace text (-1 if something else comes first). */
function nextEl(nodes: Node[], i: number): number {
  let j = i + 1;
  while (j < nodes.length && nodes[j].type === "text" && !(nodes[j] as { value: string }).value.trim()) j++;
  return j < nodes.length && isEl(nodes[j]) ? j : -1;
}

const MENU_ROOTS = ["dropdown-menu", "context-menu", "menubar", "navigation-menu", "select"];

function groupParts(nodes: Node[]): Node[] {
  const out: Node[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    if (!isEl(n)) {
      out.push(n);
      continue;
    }
    // A run of menu radio items -> <XRadioGroup defaultValue="(the checked one)">.
    if (n.tag === "button" && attr(n, "role") === "menuitemradio") {
      let last = i;
      for (let j = nextEl(nodes, i); j > 0 && attr(nodes[j] as El, "role") === "menuitemradio"; j = nextEl(nodes, j)) last = j;
      const run = nodes.slice(i, last + 1);
      const checked = run.filter(isEl).find((r) => attr(r, "aria-checked") === "true");
      const value = checked ? attr(checked, "value") ?? "" : null;
      const comp = menuPart(menuPrefix(n), "RadioGroup");
      out.push(wrapRun(out, run, { comp, tag: "ng-container", props: value !== null ? [["defaultValue", value]] : [] }));
      i = last;
      continue;
    }
    // Native popover: trigger[popovertarget=id] + the next sibling div.popover#id -> <Popover>.
    const target = attr(n, "popovertarget");
    const j = nextEl(nodes, i);
    const t = j > 0 ? (nodes[j] as El) : null;
    if (target && t && attr(t, "id") === target && hasAttr(t, "popover")) {
      COMPOSED.set(n, "PopoverTrigger");
      out.push(wrapRun(out, nodes.slice(i, j + 1), { comp: "Popover", tag: "div", props: [] }));
      i = j;
      continue;
    }
    // A menu trigger + .menu with no root around them (e.g. in a breadcrumb) -> <DropdownMenu>.
    if (attr(n, "data-bs-toggle") === "menu" && t && classesOf(t).includes("menu") && !hasAttr(n, "role")) {
      const p = PARENT.get(n);
      const rooted = p && (MENU_ROOTS.some((c) => classesOf(p).includes(c)) || classesOf(p).includes("submenu") || classesOf(p).includes("menubar-menu") || classesOf(p).includes("navigation-menu-item"));
      if (!rooted) {
        COMPOSED.set(n, "DropdownMenuTrigger");
        out.push(wrapRun(out, nodes.slice(i, j + 1), { comp: "DropdownMenu", tag: "div", props: [] }));
        i = j;
        continue;
      }
    }
    out.push(n);
  }
  return out;
}

function wrapped(node: El, used: Set<string>, parent: El | null): string {
  const { mapped, indent } = WRAPS.get(node)!;
  const m: Mapped = {
    ...mapped,
    // The run is grouped already: don't group it again.
    rawChildren: (u) => `\n${indent}  ${serialize(node.children, u, parent, false).replace(/\n/g, "\n  ")}\n${indent}`,
  };
  used.add(m.comp);
  return componentElement(m, used, node);
}

// Tooltip: Bootstrap's data-bs-toggle="tooltip" on the trigger itself.
const TOOLTIP_ATTRS = ["data-bs-toggle", "data-bs-title", "data-bs-placement"];

/** <Tooltip><TooltipTrigger asChild>…</TooltipTrigger><TooltipContent>…</TooltipContent></Tooltip> */
function tooltip(node: El, used: Set<string>, parent: El | null, ind: string): string {
  const title = attr(node, "data-bs-title") ?? "";
  const side = attr(node, "data-bs-placement");
  const clean: El = { ...node, attrs: node.attrs.filter(([n]) => !TOOLTIP_ATTRS.includes(n)) };
  PARENT.set(clean, PARENT.get(node) ?? null);
  used.add("Tooltip");
  used.add("TooltipContent");
  const trigger = composed(clean, "TooltipTrigger", used, parent).replace(/\n/g, "\n  ");
  const content = `<TooltipContent${side && side !== "top" ? ` side="${side}"` : ""}>${jsxText(title)}</TooltipContent>`;
  return `<Tooltip>\n${ind}  ${trigger}\n${ind}  ${content}\n${ind}</Tooltip>`;
}

function serialize(nodes: Node[], used: Set<string>, parent: El | null = null, group = true): string {
  const list = group ? groupParts(groupOverlays(nodes)) : nodes;
  return list
    .map((node, i) => {
      if (node.type === "text") return jsxText(node.value);
      if (node.type === "comment") return `{/*${node.value}*/}`;
      if (OVERLAY.has(node)) return overlayRoot(node, used, parent);
      if (WRAPS.has(node)) return wrapped(node, used, parent);
      if (attr(node, "data-bs-toggle") === "tooltip" && !hasTooltipProp(node)) return tooltip(node, used, parent, indentAt(list, i));
      const comp = COMPOSED.get(node) ?? composedPart(node);
      if (comp) return composed(node, comp, used, parent);
      const m = map(node, parent);
      if (!m) {
        const formField = ["input", "select", "textarea"].includes(node.tag);
        const attrs = attrString(node.attrs, formField);
        const isVoid = VOID.has(node.tag.toLowerCase());
        if (isVoid) return `<${node.tag}${attrs} />`;
        return `<${node.tag}${attrs}>${serialize(node.children, used, node)}</${node.tag}>`;
      }
      used.add(m.comp);
      for (const u of m.uses ?? []) used.add(u);
      return componentElement(m, used, node);
    })
    .join("");
}

/** Sidebar menu buttons take their tooltip as a prop instead. */
const hasTooltipProp = (el: El) => classesOf(el).includes("sidebar-menu-button");

function componentElement(m: Mapped, used: Set<string>, node: El): string {
  const props = m.props.map(([k, v]) => ` ${k}="${v}"`).join("");
  const exprs = (m.exprProps ?? []).map(([k, v]) => ` ${k}={${v}}`).join("");
  const bools = (m.bools ?? []).map((b) => ` ${b}`).join("");
  const checked = m.checked ? " defaultChecked" : "";
  const children = m.rawChildren ? m.rawChildren(used)
    : m.codeText !== undefined ? `{${templateLiteral(m.codeText)}}`
    : serialize(m.children, used, node);
  if (m.asChild) {
    // <Button asChild><a href="…">…</a></Button>
    const inner = `<${m.tag}${attrString([...classAttr(m.classes), ...m.attrs])}>${children}</${m.tag}>`;
    return `<${m.comp}${props}${exprs}${bools} asChild>${inner}</${m.comp}>`;
  }
  // An initial value is defaultValue (a bare `value` makes the field read-only without onChange).
  const formField = ["Input", "Textarea", "InputGroupInput", "InputGroupTextarea", "NativeSelect", "CommandInput", "DatePicker"].includes(m.comp);
  const attrs = attrString([...classAttr(m.classes), ...m.attrs], formField);
  const open = `<${m.comp}${props}${exprs}${attrs}${bools}${checked}`;
  return m.children.length || children.trim() ? `${open}>${children}</${m.comp}>` : `${open} />`;
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export interface ReactSnippet {
  /** The imports, a blank line and the markup. */
  react: string;
  /** Component names used, e.g. ["Button", "Card", …]. */
  components: string[];
  /** The pieces, for embedding in a larger file. */
  imports: string[];
  markup: string;
}

function importLines(used: Set<string>): string[] {
  const byModule = new Map<string, string[]>();
  for (const comp of Object.keys(COMPONENTS)) {
    if (!used.has(comp)) continue;
    const { module } = COMPONENTS[comp];
    byModule.set(module, [...(byModule.get(module) ?? []), comp]);
  }
  // Names sorted as in shadcn's docs (Card, CardContent, CardHeader …).
  return [...byModule].map(([module, names]) => `import { ${names.sort().join(", ")} } from "@/components/ui/${module}";`);
}

/** Component usage for React and Next.js, with imports. */
export function toReact(html: string): ReactSnippet {
  const used = new Set<string>();
  const markup = serialize(parse(html.trim()), used);
  const imports = importLines(used);
  return {
    react: imports.length ? `${imports.join("\n")}\n\n${markup}` : markup,
    components: Object.keys(COMPONENTS).filter((c) => used.has(c)),
    imports,
    markup,
  };
}

/** Just the markup, no imports (for short inline usage like tables). */
export function usageOnly(html: string): string {
  return serialize(parse(html.trim()), new Set());
}

/** Registry components (by module name, e.g. "input") that the markup uses. */
export function componentsIn(html: string): string[] {
  const used = new Set<string>();
  serialize(parse(html.trim()), used, null);
  return [...new Set([...used].map((c) => COMPONENTS[c].module))];
}

/** Plain JSX (no component mapping), for snippets that aren't component examples. */
export function htmlToJsx(html: string): string {
  const plain = (nodes: Node[]): string =>
    nodes
      .map((n) => {
        if (n.type === "text") return jsxText(n.value);
        if (n.type === "comment") return `{/*${n.value}*/}`;
        const attrs = attrString(n.attrs, ["input", "select", "textarea"].includes(n.tag));
        return VOID.has(n.tag.toLowerCase()) ? `<${n.tag}${attrs} />` : `<${n.tag}${attrs}>${plain(n.children)}</${n.tag}>`;
      })
      .join("");
  return plain(parse(html.trim()));
}
