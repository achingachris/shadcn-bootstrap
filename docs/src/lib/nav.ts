import { blockParts, chartTitle, chartTypes, componentHref, menuComponents, type CatalogEntry } from "./catalog";
import { blockCategories } from "./blocks";
import { skills } from "./skills";
import { contentNav, customizeNav, formsNav, layoutNav, utilitiesNav } from "./bootstrap-coverage";

export interface NavItem {
  title: string;
  href: string;
  status?: string;
}

export const gettingStarted: NavItem[] = [
  { title: "Introduction", href: "/docs/" },
  { title: "Installation", href: "/docs/installation/" },
  { title: "Bootstrap 5.3", href: "/docs/bootstrap-5/" },
  { title: "Migrate from shadcn/ui", href: "/docs/migration/" },
  { title: "CLI", href: "/docs/cli/" },
  { title: "Accessibility", href: "/docs/accessibility/" },
  { title: "Bootstrap coverage", href: "/docs/bootstrap/" },
  { title: "Changelog", href: "/docs/changelog/" },
  { title: "AI", href: "/docs/ai/" },
  { title: "Theme generator", href: "/themes/" },
];

export const frameworkNav: NavItem[] = [
  { title: "React", href: "/docs/frameworks/react/" },
  { title: "Next.js", href: "/docs/frameworks/next/" },
  { title: "Vue", href: "/docs/frameworks/vue/" },
  { title: "Angular", href: "/docs/frameworks/angular/" },
  { title: "HTML", href: "/docs/frameworks/html/" },
];

export { contentNav, customizeNav, formsNav, layoutNav, utilitiesNav };

const navItem = (c: CatalogEntry): NavItem => ({ title: c.title, href: componentHref(c), status: c.status });

/** Every component, A to Z: shadcn/ui's and Bootstrap 6's extras. Page sections (Footer) are under UI Blocks. */
export const componentNav: NavItem[] = [{ title: "Overview", href: "/docs/components/" }, ...menuComponents.map(navItem)];

/** UI Blocks: featured, one page per category. A component that shares a category name (Footer) is that page, not a second link. */
export const blockNav: NavItem[] = [
  { title: "Featured", href: "/docs/blocks/" },
  ...blockCategories.map((c) => ({ title: c.title, href: `/docs/blocks/${c.name}/` })),
  ...blockParts.filter((c) => !blockCategories.some((cat) => cat.name === c.name)).map(navItem),
];

/** Chart galleries: one page per chart type that has examples in registry/chart/. */
export const chartNav: NavItem[] = chartTypes.map((t) => ({ title: chartTitle(t), href: `/docs/charts/${t}/` }));

/** One page per agent skill. Not in the sidebar (the AI page lists them), but in search. */
export const skillNav: NavItem[] = skills.map((s) => ({ title: `Skill: ${s.name}`, href: s.page }));

const pages: NavItem[] = [
  ...gettingStarted,
  ...frameworkNav,
  ...customizeNav,
  ...layoutNav.map((i) => ({ ...i, title: `Layout: ${i.title}` })),
  ...contentNav,
  // The Forms menu also links component pages; search lists those once, as components.
  ...formsNav.filter((i) => i.href.startsWith("/docs/forms/")).map((i) => ({ ...i, title: `Forms: ${i.title}` })),
  ...componentNav,
  ...blockNav,
  ...chartNav,
  ...utilitiesNav.map((i) => ({ ...i, title: `Utilities: ${i.title}` })),
  ...skillNav,
];

// Search finds a page by its title, so two pages can't share one ("Sidebar" is a component and a
// block). The first keeps its title; a later one is told apart by its section.
const SECTION_LABELS: [string, string][] = [
  ["/docs/components/", "component"],
  ["/docs/blocks/", "block"],
  ["/docs/charts/", "chart"],
  ["/docs/forms/", "form"],
  ["/docs/utilities/", "utility"],
];
const used = new Set<string>();
export const allPages: NavItem[] = pages.map((page) => {
  let title = page.title;
  if (used.has(title)) {
    const label = SECTION_LABELS.find(([prefix]) => page.href.startsWith(prefix))?.[1] ?? page.href.replace(/^\/docs\/|\/$/g, "");
    title = `${page.title} (${label})`;
  }
  used.add(title);
  return title === page.title ? page : { ...page, title };
});
