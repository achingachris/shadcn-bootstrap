// Renders one block's page (registry/blocks/<name>/react/page.tsx) for /view/<name>/.
// Astro can only hydrate components it imports by name, so this one component loads every
// block's page lazily and picks one by `name`: each preview downloads only its own block.
import * as React from "react";

type PageModule = { default: React.ComponentType };
const pages = import.meta.glob<PageModule>("../../../registry/blocks/*/react/page.tsx");
const lazyPages = new Map<string, React.LazyExoticComponent<React.ComponentType>>();

function lazyPage(name: string) {
  let page = lazyPages.get(name);
  if (!page) {
    const load = pages[`../../../registry/blocks/${name}/react/page.tsx`];
    if (!load) throw new Error(`No React page for block "${name}"`);
    page = React.lazy(load);
    lazyPages.set(name, page);
  }
  return page;
}

export default function BlockPreview({ name }: { name: string }) {
  const Page = lazyPage(name);
  return (
    <React.Suspense fallback={null}>
      <Page />
    </React.Suspense>
  );
}
