// Every page of Bootstrap 6's docs (site/data/sidebar.yml at v6.0.0-alpha.2) and where
// shadcn-bootstrap covers it. Drives the docs menu sections for Customize, Layout, Content,
// Forms and Utilities, the "Bootstrap reference" links at the end of those pages, and the
// coverage table on /docs/bootstrap/. When a Bootstrap alpha adds or renames a page, add it here.
import { BOOTSTRAP_DOCS } from "./build-info";

/**
 * - `page`: one of our pages is about it.
 * - `component`: a component page covers it.
 * - `section`: a section of one of our pages covers it (`href` has the anchor).
 * - `bootstrap`: nothing changes under shadcn-bootstrap; Bootstrap's page is the reference.
 */
export type Coverage = "page" | "component" | "section" | "bootstrap";

export interface BootstrapPage {
  section: string;
  /** Utilities sub-group (Color, Layout, Flex & Grid…), as in Bootstrap's menu. */
  group?: string;
  title: string;
  /** Path under BOOTSTRAP_DOCS, without slashes at the ends: "utilities/flex". */
  path: string;
  coverage: Coverage;
  /** Our page, when coverage isn't `bootstrap`. */
  href?: string;
}

const p = (section: string, title: string, path: string, coverage: Coverage, href?: string, group?: string): BootstrapPage => ({
  section,
  group,
  title,
  path,
  coverage,
  href,
});
const u = (group: string, title: string, slug: string, href: string, coverage: Coverage = "section") =>
  p("Utilities", title, `utilities/${slug}`, coverage, href, group);
const c = (section: string, title: string, path: string, component: string) =>
  p(section, title, path, "component", `/docs/components/${component}/`);

export const bootstrapPages: BootstrapPage[] = [
  p("Getting started", "Install", "getting-started/install", "page", "/docs/installation/"),
  p("Getting started", "AI", "getting-started/ai", "page", "/docs/ai/"),
  p("Getting started", "Approach", "getting-started/approach", "section", "/docs/#how-it-works"),
  p("Getting started", "CSS variables", "getting-started/css-variables", "section", "/docs/theming/#tokens"),
  p("Getting started", "JavaScript", "getting-started/javascript", "section", "/docs/frameworks/react/"),
  p("Getting started", "Browsers & devices", "getting-started/browsers-devices", "section", "/docs/installation/#browser-support"),
  p("Getting started", "Accessibility", "getting-started/accessibility", "page", "/docs/accessibility/"),

  p("Guides", "Quickstart", "guides/quickstart", "page", "/docs/frameworks/html/"),
  p("Guides", "npm", "guides/npm", "section", "/docs/installation/#npm"),
  p("Guides", "Webpack", "guides/webpack", "bootstrap"),
  p("Guides", "Parcel", "guides/parcel", "bootstrap"),
  p("Guides", "Vite", "guides/vite", "section", "/docs/frameworks/react/"),
  p("Guides", "Contribute", "guides/contribute", "bootstrap"),
  p("Guides", "Migration", "guides/migration", "page", "/docs/ai/shadcn-bootstrap-from-bootstrap5/"),

  p("Customize", "Overview", "customize/overview", "section", "/docs/customize/sass/"),
  p("Customize", "Sass", "customize/sass", "page", "/docs/customize/sass/"),
  p("Customize", "Options", "customize/options", "section", "/docs/customize/sass/#options"),
  p("Customize", "Color", "customize/color", "page", "/docs/customize/colors/"),
  p("Customize", "Theme", "customize/theme", "section", "/docs/customize/colors/#theme-classes"),
  p("Customize", "Color modes", "customize/color-modes", "page", "/docs/dark-mode/"),
  p("Customize", "Components", "customize/components", "page", "/docs/customize/components/"),
  p("Customize", "Transitions", "customize/transitions", "page", "/docs/customize/motion/"),
  p("Customize", "RTL", "customize/rtl", "page", "/docs/customize/rtl/"),
  p("Customize", "Optimize", "customize/optimize", "page", "/docs/customize/optimize/"),

  p("Layout", "Breakpoints", "layout/breakpoints", "page", "/docs/layout/breakpoints/"),
  p("Layout", "Containers", "layout/containers", "page", "/docs/layout/containers/"),
  p("Layout", "Grid", "layout/grid", "page", "/docs/layout/grid/"),
  p("Layout", "Columns", "layout/columns", "section", "/docs/layout/grid/#columns"),
  p("Layout", "Gutters", "layout/gutters", "section", "/docs/layout/grid/#gutters"),
  p("Layout", "Utilities", "layout/utilities", "section", "/docs/utilities/layout/"),
  p("Layout", "Z-index", "layout/z-index", "page", "/docs/layout/z-index/"),
  p("Layout", "CSS Grid", "layout/css-grid", "page", "/docs/layout/css-grid/"),

  p("Content", "Reboot", "content/reboot", "page", "/docs/content/reboot/"),
  c("Content", "Typography", "content/typography", "typography"),
  p("Content", "Images", "content/images", "page", "/docs/content/images/"),
  c("Content", "Tables", "content/tables", "table"),
  c("Content", "Prose", "content/prose", "typography"),

  p("Forms", "Overview", "forms/overview", "page", "/docs/forms/"),
  c("Forms", "Field", "forms/field", "field"),
  c("Forms", "Form control", "forms/form-control", "input"),
  c("Forms", "Checkbox", "forms/checkbox", "checkbox"),
  c("Forms", "Radio", "forms/radio", "radio-group"),
  c("Forms", "Switch", "forms/switch", "switch"),
  c("Forms", "Range", "forms/range", "slider"),
  c("Forms", "Input group", "forms/input-group", "input-group"),
  c("Forms", "Floating labels", "forms/floating-labels", "floating-label"),
  p("Forms", "Form adorn", "forms/form-adorn", "page", "/docs/forms/form-adorn/"),
  c("Forms", "Combobox", "forms/combobox", "combobox"),
  c("Forms", "Datepicker", "forms/datepicker", "date-picker"),
  c("Forms", "OTP input", "forms/otp-input", "input-otp"),
  c("Forms", "Password strength", "forms/password-strength", "password-strength"),
  p("Forms", "Layout", "forms/layout", "page", "/docs/forms/layout/"),
  p("Forms", "Validation", "forms/validation", "page", "/docs/forms/validation/"),

  c("Components", "Accordion", "components/accordion", "accordion"),
  c("Components", "Alert", "components/alert", "alert"),
  c("Components", "Avatar", "components/avatar", "avatar"),
  c("Components", "Badge", "components/badge", "badge"),
  c("Components", "Breadcrumb", "components/breadcrumb", "breadcrumb"),
  c("Components", "Button", "components/button", "button"),
  c("Components", "Button group", "components/button-group", "button-group"),
  c("Components", "Card", "components/card", "card"),
  c("Components", "Carousel", "components/carousel", "carousel"),
  c("Components", "Chips", "components/chips", "chip"),
  c("Components", "Close button", "components/close-button", "close-button"),
  c("Components", "Collapse", "components/collapse", "collapsible"),
  c("Components", "Dialog", "components/dialog", "dialog"),
  c("Components", "Drawer", "components/drawer", "drawer"),
  c("Components", "List group", "components/list-group", "list-group"),
  c("Components", "Menu", "components/menu", "dropdown-menu"),
  c("Components", "Nav", "components/nav", "navigation-menu"),
  c("Components", "Nav overflow", "components/nav-overflow", "nav-overflow"),
  c("Components", "Navbar", "components/navbar", "navbar"),
  c("Components", "Pagination", "components/pagination", "pagination"),
  c("Components", "Placeholder", "components/placeholder", "skeleton"),
  c("Components", "Popover", "components/popover", "popover"),
  c("Components", "Progress", "components/progress", "progress"),
  c("Components", "Scrollspy", "components/scrollspy", "scrollspy"),
  c("Components", "Spinner", "components/spinner", "spinner"),
  c("Components", "Stepper", "components/stepper", "stepper"),
  c("Components", "Tab", "components/tab", "tabs"),
  c("Components", "Toasts", "components/toasts", "toast"),
  c("Components", "Toggler", "components/toggler", "sidebar"),
  c("Components", "Tooltip", "components/tooltip", "tooltip"),

  p("Helpers", "Focus ring", "helpers/focus-ring", "section", "/docs/utilities/helpers/#focus-ring"),
  p("Helpers", "Hover lift", "helpers/hover-lift", "section", "/docs/utilities/helpers/#hover-lift"),
  p("Helpers", "Icon link", "helpers/icon-link", "section", "/docs/utilities/helpers/#icon-link"),
  p("Helpers", "Position", "helpers/position", "section", "/docs/utilities/helpers/#position"),
  p("Helpers", "Stacks", "helpers/stacks", "section", "/docs/utilities/helpers/#stacks"),
  p("Helpers", "Stretched link", "helpers/stretched-link", "section", "/docs/utilities/helpers/#stretched-link"),
  p("Helpers", "Text truncation", "helpers/text-truncation", "section", "/docs/utilities/helpers/#text-truncation"),
  p("Helpers", "Vertical rule", "helpers/vertical-rule", "section", "/docs/utilities/helpers/#vertical-rule"),
  p("Helpers", "Visually hidden", "helpers/visually-hidden", "section", "/docs/utilities/helpers/#visually-hidden"),

  u("API", "API", "api", "/docs/utilities/", "page"),
  u("Color", "Colors", "colors", "/docs/utilities/color/#text-color"),
  u("Color", "Background", "background", "/docs/utilities/color/#background"),
  u("Color", "Color scheme", "color-scheme", "/docs/utilities/color/#color-scheme"),
  u("Color", "Theme", "theme", "/docs/utilities/color/#theme"),
  u("Layout", "Aspect ratio", "aspect-ratio", "/docs/utilities/layout/#aspect-ratio"),
  u("Layout", "Container queries", "container-queries", "/docs/utilities/layout/#container-queries"),
  u("Layout", "Display", "display", "/docs/utilities/layout/#display"),
  u("Layout", "Float", "float", "/docs/utilities/layout/#float"),
  u("Layout", "Object fit", "object-fit", "/docs/utilities/layout/#object-fit"),
  u("Layout", "Overflow", "overflow", "/docs/utilities/layout/#overflow"),
  u("Layout", "Position", "position", "/docs/utilities/layout/#position"),
  u("Layout", "Visibility", "visibility", "/docs/utilities/layout/#visibility"),
  u("Layout", "Z-index", "z-index", "/docs/utilities/layout/#z-index"),
  u("Flex & Grid", "Align content", "align-content", "/docs/utilities/flex-grid/#align-content"),
  u("Flex & Grid", "Align items", "align-items", "/docs/utilities/flex-grid/#align-items"),
  u("Flex & Grid", "Align self", "align-self", "/docs/utilities/flex-grid/#align-self"),
  u("Flex & Grid", "Flex", "flex", "/docs/utilities/flex-grid/#flex"),
  u("Flex & Grid", "Gap", "gap", "/docs/utilities/flex-grid/#gap"),
  u("Flex & Grid", "Grid", "grid", "/docs/utilities/flex-grid/#grid"),
  u("Flex & Grid", "Justify content", "justify-content", "/docs/utilities/flex-grid/#justify-content"),
  u("Flex & Grid", "Justify items", "justify-items", "/docs/utilities/flex-grid/#justify-items"),
  u("Flex & Grid", "Place items", "place-items", "/docs/utilities/flex-grid/#place-items"),
  u("Sizing", "Width", "width", "/docs/utilities/sizing/#width"),
  u("Sizing", "Height", "height", "/docs/utilities/sizing/#height"),
  u("Spacing", "Margin", "margin", "/docs/utilities/spacing/#margin"),
  u("Spacing", "Padding", "padding", "/docs/utilities/spacing/#padding"),
  u("Spacing", "Space", "space", "/docs/utilities/spacing/#space"),
  u("Type", "Font family", "font-family", "/docs/utilities/type/#font-family"),
  u("Type", "Font size", "font-size", "/docs/utilities/type/#font-size"),
  u("Type", "Font style", "font-style", "/docs/utilities/type/#font-style"),
  u("Type", "Font variant numeric", "font-variant-numeric", "/docs/utilities/type/#font-variant-numeric"),
  u("Type", "Font weight", "font-weight", "/docs/utilities/type/#font-weight"),
  u("Type", "Line height", "line-height", "/docs/utilities/type/#line-height"),
  u("Type", "Link", "link", "/docs/utilities/type/#link"),
  u("Type", "Text alignment", "text-alignment", "/docs/utilities/type/#text-alignment"),
  u("Type", "Text decoration", "text-decoration", "/docs/utilities/type/#text-decoration"),
  u("Type", "Text transform", "text-transform", "/docs/utilities/type/#text-transform"),
  u("Type", "Text wrapping", "text-wrapping", "/docs/utilities/type/#text-wrapping"),
  u("Type", "Vertical align", "vertical-align", "/docs/utilities/type/#vertical-align"),
  u("Borders", "Border", "border", "/docs/utilities/borders/#border"),
  u("Borders", "Border color", "border-color", "/docs/utilities/borders/#border-color"),
  u("Borders", "Border radius", "border-radius", "/docs/utilities/borders/#border-radius"),
  u("Borders", "Divide", "divide", "/docs/utilities/borders/#divide"),
  u("Interactions", "Pointer events", "pointer-events", "/docs/utilities/interactions/#pointer-events"),
  u("Interactions", "User select", "user-select", "/docs/utilities/interactions/#user-select"),
  u("Effects", "Motion", "motion", "/docs/utilities/effects/#motion"),
  u("Effects", "Opacity", "opacity", "/docs/utilities/effects/#opacity"),
  u("Effects", "Shadows", "shadows", "/docs/utilities/effects/#shadows"),
];

export const bootstrapUrl = (path: string) => `${BOOTSTRAP_DOCS}/${path}/`;

/** The Bootstrap pages one of our pages covers (its href, ignoring anchors). */
export const pagesCoveredBy = (href: string) =>
  bootstrapPages.filter((b) => b.href && b.href.split("#")[0] === href);

/** Our own pages for Bootstrap's sections, in menu order. Titles are ours. */
export const customizeNav = [
  { title: "Theming", href: "/docs/theming/" },
  { title: "Dark mode", href: "/docs/dark-mode/" },
  { title: "Colors", href: "/docs/customize/colors/" },
  { title: "Component tokens", href: "/docs/customize/components/" },
  { title: "Motion", href: "/docs/customize/motion/" },
  { title: "RTL", href: "/docs/customize/rtl/" },
  { title: "Sass", href: "/docs/customize/sass/" },
  { title: "Optimize", href: "/docs/customize/optimize/" },
];

export const layoutNav = [
  { title: "Breakpoints", href: "/docs/layout/breakpoints/" },
  { title: "Containers", href: "/docs/layout/containers/" },
  { title: "Grid", href: "/docs/layout/grid/" },
  { title: "CSS Grid", href: "/docs/layout/css-grid/" },
  { title: "Z-index", href: "/docs/layout/z-index/" },
];

export const contentNav = [
  { title: "Reboot", href: "/docs/content/reboot/" },
  { title: "Images", href: "/docs/content/images/" },
];

/**
 * Every page of Bootstrap's Forms menu, in its order, under our titles. Most are component
 * pages, which the Components menu lists too. Bootstrap's "Form control" page is three of
 * ours: Input, Textarea and Native Select.
 */
export const formsNav = [
  { title: "Overview", href: "/docs/forms/" },
  { title: "Field", href: "/docs/components/field/" },
  { title: "Input", href: "/docs/components/input/" },
  { title: "Textarea", href: "/docs/components/textarea/" },
  { title: "Native Select", href: "/docs/components/native-select/" },
  { title: "Checkbox", href: "/docs/components/checkbox/" },
  { title: "Radio Group", href: "/docs/components/radio-group/" },
  { title: "Switch", href: "/docs/components/switch/" },
  { title: "Slider", href: "/docs/components/slider/" },
  { title: "Input Group", href: "/docs/components/input-group/" },
  { title: "Floating Label", href: "/docs/components/floating-label/" },
  { title: "Form adorn", href: "/docs/forms/form-adorn/" },
  { title: "Combobox", href: "/docs/components/combobox/" },
  { title: "Date Picker", href: "/docs/components/date-picker/" },
  { title: "Input OTP", href: "/docs/components/input-otp/" },
  { title: "Password Strength", href: "/docs/components/password-strength/" },
  { title: "Layout", href: "/docs/forms/layout/" },
  { title: "Validation", href: "/docs/forms/validation/" },
];

export const utilitiesNav = [
  { title: "Overview", href: "/docs/utilities/" },
  { title: "Helpers", href: "/docs/utilities/helpers/" },
  { title: "Color", href: "/docs/utilities/color/" },
  { title: "Layout", href: "/docs/utilities/layout/" },
  { title: "Flex & Grid", href: "/docs/utilities/flex-grid/" },
  { title: "Sizing", href: "/docs/utilities/sizing/" },
  { title: "Spacing", href: "/docs/utilities/spacing/" },
  { title: "Type", href: "/docs/utilities/type/" },
  { title: "Borders", href: "/docs/utilities/borders/" },
  { title: "Interactions", href: "/docs/utilities/interactions/" },
  { title: "Effects", href: "/docs/utilities/effects/" },
];
