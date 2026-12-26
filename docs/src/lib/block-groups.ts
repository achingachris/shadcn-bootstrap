// The lead of each category page, /docs/blocks/<category>/, and the sections it is split into:
// each a list of block names in display order. The docs build fails on a block that
// no section lists, so add new blocks to one.
export interface BlockGroup {
  title: string;
  id: string;
  names: string[];
}

export const blockLeads: Record<string, string> = {
  "dashboard": "Operational dashboards: analytics overviews, KPI cards, activity streams, transactions, quotas, goals, team views, revenue, system health, and leaderboards.",
  "app-shell": "Application shells, multi-pane layouts, settings, docs, editors, empty states, error pages, maintenance, offline mode, and status pages.",
  "data": "Data display blocks: tables, spreadsheets, pivots, lists, cards, trees, timelines, Kanban, calendars, roadmaps, maps, diffs, logs, terminals, JSON, and tags.",
  "sidebar": "Sidebar layouts: grouped and collapsible navigation, submenus, icons only, floating and inset, on the right or on both sides.",
  "nav": "Navigation for a product: navbars, sidebars, tabs, pagination, wayfinding, menus, and the small pieces around a page.",
  "auth": "Account and onboarding pages: login, signup, verification, SSO, passkeys, password recovery, and guided workspace setup.",
  "headers": "Page headers and heroes: a centered or split opening, a photograph, a film, an illustration, a form, a product shot, a code sample, a moving background, and the compact headers a product page uses.",
  "marketing": "Marketing sections: proof, features, pricing, calls to action, the company, events, writing, and contact.",
  "charts": "Chart blocks: one card per chart type with its title, legend, and controls, from lines and bars to Sankey, treemap, candlestick, and a tile map. The chart types the Chart component draws use it; the rest are plain SVG and CSS on the same tokens.",
  "forms": "Forms and inputs: account and billing forms, surveys and wizards, search and filters, uploads and editors, and the pickers a form needs, each with visible labels, inline validation, and keyboard support.",
  "settings": "Settings and admin pages: account, appearance, billing and plans, team and access, developer tools, and data controls, each a section you can drop into a settings layout.",
  "ecommerce": "Storefront blocks: catalog and product pages, cart and checkout, payment by card, PayPal, or M-Pesa, orders and returns, reviews, and the small pieces around them.",
  "finance": "Finance and payment blocks: balances and transactions, sending and requesting money, cards and payouts, invoices, budgets, and the paywall, upgrade, and payment result screens.",
  "communication": "Communication and social blocks: chat, email, comments, reactions, and polls, calls, notifications, profiles, feeds, and sharing.",
  "ai": "AI interface blocks: chat and prompts, model selection, streaming, reasoning and tool calls, citations, artifacts, usage, and the controls around a generated answer.",
  "productivity": "Productivity and developer tools: tasks, projects, time, and scheduling, canvases and builders, notes and media, a SQL console, an API playground, deployments, pipelines, and incidents.",
  "overlays": "Overlay and feedback patterns: dialogs, sheets, popovers, and menus in real use, toasts and alerts, loading states, and the prompts a product shows over a page.",
  "content": "Content and media blocks: articles and reference pages, quotes and callouts, galleries and sliders, and players for video, audio, and embeds.",
  "mobile": "Mobile patterns, each shown at phone width: bottom and action sheets, pull to refresh, a segmented control, an app bar, and a splash screen.",
  "utility": "Utility blocks: offline and update banners, an age gate, region and currency, keyboard shortcuts, help and support, a print view, and accessibility settings.",
};

export const blockGroups: Record<string, BlockGroup[]> = {
  "dashboard": [
    { title: "Overviews & metrics", id: "overviews", names: ["dashboard-01", "dashboard-02", "dashboard-03", "dashboard-10", "dashboard-12"] },
    { title: "Operations & streams", id: "operations", names: ["dashboard-04", "dashboard-05", "dashboard-08", "dashboard-09", "dashboard-13"] },
    { title: "Planning & teams", id: "planning", names: ["dashboard-06", "dashboard-07", "dashboard-11", "dashboard-14"] },
  ],
  "app-shell": [
    { title: "App layouts", id: "layouts", names: ["app-shell-01", "app-shell-02", "app-shell-03", "app-shell-04", "app-shell-05", "app-shell-06", "app-shell-07", "app-shell-08", "app-shell-09"] },
    { title: "Empty states", id: "empty-states", names: ["app-shell-10", "app-shell-11", "app-shell-12", "app-shell-13"] },
    { title: "System & status", id: "system", names: ["app-shell-14", "app-shell-15", "app-shell-16", "app-shell-17", "app-shell-18"] },
  ],
  "data": [
    { title: "Tables & grids", id: "tables", names: ["data-01", "data-02", "data-03", "data-04", "data-05", "data-06"] },
    { title: "Lists, cards & trees", id: "lists", names: ["data-07", "data-08", "data-09", "data-10", "data-11", "data-12", "data-13"] },
    { title: "Schedules & workflows", id: "schedules", names: ["data-14", "data-15", "data-16", "data-17", "data-18", "data-19", "data-20"] },
    { title: "Maps & locations", id: "maps", names: ["data-21", "data-22"] },
    { title: "Developer & metadata", id: "developer", names: ["data-23", "data-24", "data-25", "data-26", "data-27", "data-28", "data-29", "data-30"] },
  ],
  "nav": [
    { title: "Navbar", id: "navbar", names: ["nav-01", "nav-02", "nav-03", "nav-04", "nav-05", "nav-06", "nav-07"] },
    { title: "Sidebar", id: "sidebar", names: ["nav-08", "nav-09", "nav-10", "nav-11"] },
    { title: "Tabs", id: "tabs", names: ["nav-14", "nav-15", "nav-16", "nav-12"] },
    { title: "Pagination", id: "pagination", names: ["nav-17", "nav-18", "nav-19"] },
    { title: "Wayfinding", id: "wayfinding", names: ["nav-13", "nav-20", "nav-28", "nav-29"] },
    { title: "Menus", id: "menus", names: ["nav-21", "nav-22", "nav-23", "nav-24", "nav-25"] },
    { title: "Page chrome", id: "chrome", names: ["nav-26", "nav-27", "nav-30"] },
  ],
  "headers": [
    { title: "Hero", id: "hero", names: ["header-01", "header-02", "header-03", "header-04", "header-05", "header-06", "header-07", "header-08", "header-09", "header-10", "header-17"] },
    { title: "Page header", id: "page-header", names: ["header-11", "header-12", "header-13", "header-14"] },
    { title: "Sections", id: "sections", names: ["header-15", "header-16"] },
  ],
  "marketing": [
    { title: "Proof", id: "proof", names: ["marketing-01", "marketing-02", "marketing-03", "marketing-04", "marketing-05", "marketing-06", "marketing-07", "marketing-08"] },
    { title: "Features", id: "features", names: ["marketing-09", "marketing-10", "marketing-11", "marketing-12", "marketing-13", "marketing-14", "marketing-15", "marketing-16", "marketing-17", "marketing-18"] },
    { title: "Pricing", id: "pricing", names: ["marketing-19", "marketing-20", "marketing-21", "marketing-22", "marketing-23"] },
    { title: "Calls to action", id: "cta", names: ["marketing-24", "marketing-25", "marketing-26", "marketing-27", "marketing-28", "marketing-29", "marketing-30", "marketing-31", "marketing-32", "marketing-33"] },
    { title: "Company", id: "company", names: ["marketing-34", "marketing-35", "marketing-36", "marketing-37", "marketing-38", "marketing-39", "marketing-40", "marketing-41", "marketing-42"] },
    { title: "Events", id: "events", names: ["marketing-43", "marketing-44", "marketing-45", "marketing-46", "marketing-47", "marketing-48", "marketing-49"] },
    { title: "Writing", id: "writing", names: ["marketing-50", "marketing-51", "marketing-52", "marketing-53"] },
    { title: "Contact", id: "contact", names: ["marketing-54", "marketing-55", "marketing-56", "marketing-57"] },
  ],
  "auth": [
    { title: "Login", id: "login", names: ["login-01", "login-02", "login-03", "login-04", "login-05"] },
    { title: "Signup", id: "signup", names: ["signup-01", "signup-02", "signup-03", "signup-04", "signup-05"] },
    { title: "Verification & access", id: "verification", names: ["auth-01", "auth-02", "auth-03", "auth-04", "auth-05", "auth-06", "auth-07", "auth-08"] },
    { title: "Reset password", id: "reset-password", names: ["reset-password-01"] },
    { title: "Forgot password", id: "forgot-password", names: ["forgot-password-01"] },
    { title: "Onboarding", id: "onboarding", names: ["onboarding-01", "onboarding-02", "onboarding-03", "onboarding-04", "onboarding-05", "onboarding-06", "onboarding-07"] },
  ],
  "charts": [
    { title: "Trends", id: "trends", names: ["chart-01", "chart-02", "chart-03", "chart-04"] },
    { title: "Comparison", id: "comparison", names: ["chart-05", "chart-06", "chart-07", "chart-08", "chart-09", "chart-10", "chart-11"] },
    { title: "Part to whole", id: "part-to-whole", names: ["chart-12", "chart-13", "chart-14", "chart-15", "chart-16"] },
    { title: "Relationships and flow", id: "relationships", names: ["chart-17", "chart-18", "chart-19", "chart-20"] },
    { title: "Density and geography", id: "density", names: ["chart-21", "chart-22", "chart-23"] },
  ],
  "forms": [
    { title: "Account and billing", id: "account", names: ["form-01", "form-02", "form-03", "form-04"] },
    { title: "Flows", id: "flows", names: ["form-05", "form-06", "form-07", "form-08", "form-09"] },
    { title: "Search and filters", id: "search", names: ["form-10", "form-11", "form-12", "form-13"] },
    { title: "Uploads and editors", id: "uploads", names: ["form-14", "form-15", "form-16", "form-17", "form-18"] },
    { title: "Pickers and inputs", id: "pickers", names: ["form-19", "form-20", "form-21", "form-22", "form-23", "form-24", "form-25", "form-26", "form-27"] },
  ],
  "settings": [
    { title: "Account", id: "account", names: ["settings-01", "settings-02", "settings-03", "settings-04", "settings-05"] },
    { title: "Billing and plan", id: "billing", names: ["settings-06", "settings-07", "settings-08"] },
    { title: "Team and access", id: "team", names: ["settings-09", "settings-10", "settings-11"] },
    { title: "Developer", id: "developer", names: ["settings-12", "settings-13", "settings-14", "settings-15", "settings-16", "settings-17"] },
    { title: "Data and compliance", id: "data", names: ["settings-18", "settings-19", "settings-20", "settings-21"] },
  ],
  "ecommerce": [
    { title: "Catalog", id: "catalog", names: ["ecommerce-01", "ecommerce-02", "ecommerce-03", "ecommerce-04", "ecommerce-05"] },
    { title: "Product", id: "product", names: ["ecommerce-06", "ecommerce-07", "ecommerce-08", "ecommerce-09", "ecommerce-10", "ecommerce-11"] },
    { title: "Cart", id: "cart", names: ["ecommerce-12", "ecommerce-13", "ecommerce-14", "ecommerce-15", "ecommerce-16", "ecommerce-17"] },
    { title: "Checkout", id: "checkout", names: ["ecommerce-18", "ecommerce-19", "ecommerce-20", "ecommerce-21", "ecommerce-22", "ecommerce-23"] },
    { title: "Orders", id: "orders", names: ["ecommerce-24", "ecommerce-25", "ecommerce-26", "ecommerce-27", "ecommerce-28"] },
    { title: "Discovery", id: "discovery", names: ["ecommerce-29", "ecommerce-30", "ecommerce-31"] },
  ],
  "finance": [
    { title: "Money", id: "money", names: ["finance-01", "finance-02", "finance-03", "finance-04", "finance-05", "finance-06", "finance-07"] },
    { title: "Invoices and budgets", id: "invoices", names: ["finance-08", "finance-09", "finance-10", "finance-11"] },
    { title: "Upgrades and results", id: "upgrades", names: ["finance-12", "finance-13", "finance-14"] },
  ],
  "communication": [
    { title: "Messaging", id: "messaging", names: ["communication-01", "communication-02", "communication-03", "communication-04"] },
    { title: "Email", id: "email", names: ["communication-05", "communication-06"] },
    { title: "Discussion", id: "discussion", names: ["communication-07", "communication-08", "communication-09", "communication-10", "communication-11", "communication-12"] },
    { title: "Notifications and calls", id: "calls", names: ["communication-13", "communication-14", "communication-15", "communication-24"] },
    { title: "Social", id: "social", names: ["communication-16", "communication-17", "communication-18", "communication-19", "communication-20", "communication-21", "communication-22", "communication-23"] },
  ],
  "ai": [
    { title: "Conversation", id: "conversation", names: ["ai-01", "ai-02", "ai-03", "ai-04"] },
    { title: "Prompting", id: "prompting", names: ["ai-05", "ai-06", "ai-07", "ai-08"] },
    { title: "Transparency", id: "transparency", names: ["ai-09", "ai-10", "ai-11"] },
    { title: "Output and controls", id: "output", names: ["ai-12", "ai-13", "ai-14", "ai-15"] },
  ],
  "productivity": [
    { title: "Tasks and time", id: "tasks", names: ["productivity-01", "productivity-02", "productivity-03", "productivity-04", "productivity-05", "productivity-06", "productivity-19"] },
    { title: "Canvases and builders", id: "canvases", names: ["productivity-07", "productivity-08", "productivity-09"] },
    { title: "Content", id: "content", names: ["productivity-10", "productivity-11", "productivity-12", "productivity-18"] },
    { title: "Developer", id: "developer", names: ["productivity-13", "productivity-14", "productivity-15", "productivity-16", "productivity-17"] },
  ],
  "overlays": [
    { title: "Dialogs and sheets", id: "dialogs", names: ["overlay-01", "overlay-02", "overlay-03", "overlay-04", "overlay-05", "overlay-06"] },
    { title: "Popovers and menus", id: "popovers", names: ["overlay-07", "overlay-08", "overlay-09", "overlay-10", "overlay-11"] },
    { title: "Alerts and toasts", id: "alerts", names: ["overlay-12", "overlay-13", "overlay-14"] },
    { title: "Loading and progress", id: "loading", names: ["overlay-15", "overlay-16", "overlay-17"] },
    { title: "Prompts", id: "prompts", names: ["overlay-18", "overlay-19", "overlay-20", "overlay-21", "overlay-22", "overlay-23"] },
  ],
  "content": [
    { title: "Reading and reference", id: "reading", names: ["content-01", "content-02", "content-03", "content-04", "content-05", "content-06", "content-07"] },
    { title: "Images", id: "images", names: ["content-08", "content-09", "content-10"] },
    { title: "Audio and video", id: "media", names: ["content-11", "content-12", "content-13", "content-14"] },
  ],
  "mobile": [
    { title: "Sheets", id: "sheets", names: ["mobile-01", "mobile-02"] },
    { title: "Navigation and gestures", id: "navigation", names: ["mobile-03", "mobile-04", "mobile-05"] },
    { title: "Launch", id: "launch", names: ["mobile-06"] },
  ],
  "utility": [
    { title: "Banners and gates", id: "banners", names: ["utility-01", "utility-02", "utility-03"] },
    { title: "Preferences", id: "preferences", names: ["utility-04", "utility-05", "utility-06"] },
    { title: "Help and support", id: "help", names: ["utility-07", "utility-08", "utility-09", "utility-10"] },
    { title: "Documents", id: "documents", names: ["utility-11"] },
  ],
};
