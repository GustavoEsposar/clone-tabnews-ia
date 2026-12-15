import { expect, test } from "vitest";

// Este teste falha de propósito (não faz parte de `npm test`).
test("home contém um texto que não existe", async () => {
  const res = await fetch(`${process.env.TEST_BASE_URL}/`);
  expect(await res.text()).toContain("Texto que não existe na home");
});
