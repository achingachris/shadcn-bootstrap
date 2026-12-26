// The screenshot comparison. Run it with `npm run test:visual`, which builds the base first.
import { join } from "node:path";
import { defineConfig } from "vitest/config";
import { browserTests } from "./vitest.config.js";

const { VISUAL_BASE_DIR, VISUAL_BASE_NAME } = process.env;
if (!VISUAL_BASE_DIR) throw new Error("Run `npm run test:visual`: it builds the version to compare with.");

export default defineConfig({
  test: {
    ...browserTests,
    include: ["visual/*.test.js"],
    provide: { roots: { head: join(import.meta.dirname, "../.."), base: VISUAL_BASE_DIR }, baseName: VISUAL_BASE_NAME ?? VISUAL_BASE_DIR },
  },
});
