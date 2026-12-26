import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["packages/{cli,css}/test/**/*.test.js"],
  },
});
