import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["tests/setup-servidor.js"],
    testTimeout: 15000,
  },
});
