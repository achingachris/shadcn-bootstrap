// The browser suites, `npm run test:browser`: keyboard and focus behavior, then axe. `npm test` runs
// the root config, which needs no browser.
import { availableParallelism } from "node:os";
import { defineConfig } from "vitest/config";
import { BaseSequencer } from "vitest/node";

/**
 * Behavior first, then axe, always in the same order. Vitest would start with the files that took longest
 * last time. After hundreds of pages Firefox can pause for seconds, and tests that measure time failed on it.
 */
class BehaviorFirst extends BaseSequencer {
  sort(files) {
    const key = ({ moduleId }) => (moduleId.includes("/behavior/") ? "0" : "1") + moduleId;
    return [...files].sort((a, b) => (key(a) < key(b) ? -1 : 1));
  }
}

export const browserTests = {
  root: import.meta.dirname,
  globalSetup: ["./src/global-setup.mjs"],
  // One process whose tests run at once, each in a Firefox of its own. The Firefoxes do the work, so
  // spreading files over more processes would add nothing but a slow file at the end.
  fileParallelism: false,
  isolate: false,
  sequence: { concurrent: true, sequencer: BehaviorFirst },
  maxConcurrency: Number(process.env.FIREFOX_COUNT) || Math.max(2, availableParallelism()),
  // A shard (src/pages.mjs) can leave a small file without tests.
  passWithNoTests: Boolean(process.env.SHARD),
  testTimeout: 180_000,
  hookTimeout: 120_000,
  // How long expect.poll() waits. Vitest's 1 s is less than a busy CI runner can freeze Firefox for.
  expect: { poll: { timeout: 10_000 } },
};

export default defineConfig({
  test: {
    ...browserTests,
    include: ["behavior/*.test.js", "a11y/*.test.js"],
    provide: { roots: { head: `${import.meta.dirname}/../..` } },
  },
});
