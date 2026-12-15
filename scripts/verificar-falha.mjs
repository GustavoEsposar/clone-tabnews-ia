// Teste de mutação da suíte: garante que o Vitest acusa falha quando um teste
// falha E que o servidor é desligado mesmo assim.
import { spawnSync } from "node:child_process";

const PORTA = 3100;

const resultado = spawnSync(
  process.execPath,
  [
    "node_modules/vitest/vitest.mjs",
    "run",
    "--config",
    "vitest.falha.config.mjs",
  ],
  { encoding: "utf8" },
);
const saida = `${resultado.stdout}\n${resultado.stderr}`;

const erros = [];

if (resultado.status === 0) {
  erros.push("O Vitest saiu com código 0, mas deveria acusar falha.");
}
if (
  !/1 failed/.test(saida) ||
  !saida.includes("Texto que não existe na home")
) {
  erros.push("A falha não veio da asserção esperada (veja a saída abaixo).");
}

const servidorAindaNoAr = await fetch(`http://localhost:${PORTA}`).then(
  () => true,
  () => false,
);
if (servidorAindaNoAr) {
  erros.push(`O servidor continua respondendo na porta ${PORTA}.`);
}

if (erros.length > 0) {
  console.error(erros.map((e) => `✗ ${e}`).join("\n"));
  console.error("\n--- saída do Vitest ---\n" + saida);
  process.exit(1);
}

console.log(`✓ Vitest acusou falha (código ${resultado.status}).`);
console.log(`✓ Servidor desligado (porta ${PORTA} livre).`);
