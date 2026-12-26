import { defineConfig } from "vitest/config";

// `npm test`: fast tests in Node. The suites that need a browser have configs of their own in
// packages/ui-tests (`npm run test:browser`, `npm run test:visual`).
export default defineConfig({
  test: {
    include: ["packages/{cli,css,ui-tests}/test/**/*.test.js"],
  },
});
