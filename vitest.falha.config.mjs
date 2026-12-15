import { defineConfig } from "vitest/config";

// Config usada só por `npm run test:falha`: roda um teste que DEVE falhar,
// reaproveitando o mesmo setup (build + servidor) da suíte normal.
export default defineConfig({
  test: {
    include: ["tests-falha/**/*.test.js"],
    globalSetup: ["tests/setup-servidor.js"],
    testTimeout: 15000,
  },
});
