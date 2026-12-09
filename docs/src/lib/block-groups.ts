// Block categories that are split into sections on /docs/blocks/<category>/: the page lead and
// the sections, each a list of block names in display order. A block that is in the catalog but
// in no section here is not shown on its category page, so add new blocks to a section.
export interface BlockGroup {
  title: string;
  id: string;
  names: string[];
}

export const blockLeads: Record<string, string> = {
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
