// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import { availableParallelism } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { pruneHighlightCache } from "./src/lib/highlight-cache.mjs";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const registryDir = join(repoRoot, "registry");

// Docs rule: every snippet shows its output. HTML/CSS snippets go through <Example>
// (rendered output above the code) and shell commands through <Terminal> (output below).
// Framework code (JSX/TSX) also goes through <Example> with its rendered output.
// A bare fenced block for any of those languages in an .mdx page fails the build.
const BANNED_FENCE = /^\s*(`{3,}|~{3,})\s*(html|css|scss|sass|jsx|tsx|bash|sh|shell|zsh|console)\b/im;

/** @returns {import("vite").Plugin} */
function snippetsNeedOutput() {
  return {
    name: "shadcn-bootstrap:snippets-need-output",
    enforce: "pre",
    transform(code, id) {
      if (!id.endsWith(".mdx")) return;
      const match = code.match(BANNED_FENCE);
      if (match) {
        const line = code.slice(0, match.index).split("\n").length;
        this.error(
          `${id}:${line}: bare \`\`\`${match[2]} fence. Snippets must show their output: use <Example> for HTML/CSS/JSX or <Terminal> for commands.`,
        );
      }
    },
  };
}

// Blocks (registry/blocks/<name>/react/) import like an installed project does: `@/lib/utils`,
// `@/components/ui/<component>` and `@/components/<part>`. The block previews (/view/<name>/)
// render those files as they ship, so resolve each alias to its registry source. `@/components/<part>`
// is the importing block's own components/ folder: two blocks may both have a login-form.tsx.
/** @returns {import("vite").Plugin} */
function registryAliases() {
  return {
    name: "shadcn-bootstrap:registry-aliases",
    enforce: "pre",
    async resolveId(id, importer) {
      if (!id.startsWith("@/")) return;
      const path = id.slice(2);
      let target;
      if (path === "lib/utils") target = join(registryDir, "_lib/utils.ts");
      else if (path.startsWith("components/ui/")) {
        const name = path.slice("components/ui/".length);
        target = join(registryDir, name, "react", `${name}.tsx`);
      } else if (path.startsWith("components/")) {
        const block = importer?.replaceAll("\\", "/").match(/\/registry\/blocks\/([^/]+)\/react\//)?.[1];
        if (block) target = join(registryDir, "blocks", block, "react", `${path}.tsx`);
      }
      if (!target) return;
      return (await this.resolve(target, importer, { skipSelf: true })) ?? target;
    },
  };
}

/** @returns {import("astro").AstroIntegration} */
function highlightCache() {
  let started = 0;
  return {
    name: "shadcn-bootstrap:highlight-cache",
    hooks: {
      "astro:build:start": () => void (started = Date.now()),
      "astro:build:done": () => pruneHighlightCache(repoRoot, started),
    },
  };
}

export default defineConfig({
  site: "https://shadcn-bootstrap.pages.dev",
  integrations: [mdx(), react(), highlightCache()],
  // Pages render in worker threads, one per CPU: most of the build is syntax highlighting, which
  // is CPU-bound. Astro's default leaves a CPU for the main thread, which only waits here.
  experimental: { parallelPrerender: { workers: availableParallelism() } },
  // Old addresses: Footer moved from Components to UI Blocks, and the Vue and Angular guides are gone
  // (0.0.9 is the last version with those components).
  redirects: {
    "/docs/frameworks/vue/": "/docs/cli/",
    "/docs/frameworks/angular/": "/docs/cli/",
    "/docs/v5/frameworks/vue/": "/docs/v5/cli/",
    "/docs/v5/frameworks/angular/": "/docs/v5/cli/",
    "/docs/components/footer/": "/docs/blocks/footer/",
    "/docs/blocks/login/": "/docs/blocks/auth/",
    "/docs/blocks/signup/": "/docs/blocks/auth/",
  },
  markdown: {
    shikiConfig: {
      themes: { light: "github-light-default", dark: "github-dark-default" },
      defaultColor: false,
    },
  },
  vite: {
    plugins: [snippetsNeedOutput(), registryAliases()],
    server: { fs: { allow: [repoRoot] } },
    css: { preprocessorOptions: { scss: { api: "modern-compiler" } } },
  },
});
