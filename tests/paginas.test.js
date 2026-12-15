import { describe, expect, test } from "vitest";

const baseUrl = process.env.TEST_BASE_URL;

describe("páginas", () => {
  test("home retorna 200 e mostra 'Em Construção'", async () => {
    const res = await fetch(`${baseUrl}/`);
    expect(res.status).toBe(200);
    expect(await res.text()).toContain("Em Construção");
  });

  test("endereço inexistente retorna 404", async () => {
    const res = await fetch(`${baseUrl}/endereco-que-nao-existe`);
    expect(res.status).toBe(404);
  });
});
