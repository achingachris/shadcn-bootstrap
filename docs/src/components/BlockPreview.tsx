// Renders one block for /view/<name>/: its page (registry/blocks/<name>/react/page.tsx), or for a
// block that is one component (registry/blocks/chart-area-default/react/chart-area-default.tsx)
// that component, centered at `width` as the block's HTML page shows it.
// Astro can only hydrate components it imports by name, so this one component loads every
// block lazily and picks one by `name`: each preview downloads only its own block.
import * as React from "react";

type BlockModule = Record<string, React.ComponentType>;
const pages = import.meta.glob<BlockModule>("../../../registry/blocks/*/react/page.tsx");
const components = import.meta.glob<BlockModule>(["../../../registry/blocks/*/react/*.tsx", "!../../../registry/blocks/*/react/page.tsx"]);
const lazyBlocks = new Map<string, React.LazyExoticComponent<React.ComponentType>>();

/** chart-area-default -> ChartAreaDefault, the component's named export. */
const exportName = (name: string) => name.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase());

function lazyBlock(name: string) {
  let block = lazyBlocks.get(name);
  if (!block) {
    const dir = `../../../registry/blocks/${name}/react`;
    const page = pages[`${dir}/page.tsx`];
    const component = components[`${dir}/${name}.tsx`];
    if (page) block = React.lazy(() => page().then((m) => ({ default: m.default })));
    else if (component) block = React.lazy(() => component().then((m) => ({ default: m[exportName(name)] })));
    else throw new Error(`No React page or component for block "${name}"`);
    lazyBlocks.set(name, block);
  }
  return block;
}

export default function BlockPreview({ name, width }: { name: string; width?: string }) {
  const Block = lazyBlock(name);
  const block = (
    <React.Suspense fallback={null}>
      <Block />
    </React.Suspense>
  );
  return width ? (
    <main className="d-flex justify-content-center p-7">
      <div className="w-100" style={{ maxWidth: width }}>{block}</div>
    </main>
  ) : (
    block
  );
}
