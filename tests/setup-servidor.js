import { execFileSync, spawn } from "node:child_process";

const PORTA = 3100;
const nextBin = "node_modules/next/dist/bin/next";
let servidor;

async function aguardarServidor(url, tentativas = 60) {
  for (let i = 0; i < tentativas; i++) {
    if (servidor.exitCode !== null) {
      throw new Error("O servidor encerrou antes de ficar pronto.");
    }
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  throw new Error(`Servidor não respondeu em ${url}.`);
}

export async function setup() {
  execFileSync(process.execPath, [nextBin, "build"], { stdio: "inherit" });

  servidor = spawn(process.execPath, [nextBin, "start", "-p", String(PORTA)], {
    stdio: "inherit",
  });
  await aguardarServidor(`http://localhost:${PORTA}`);

  process.env.TEST_BASE_URL = `http://localhost:${PORTA}`;
}

export async function teardown() {
  if (!servidor || servidor.exitCode !== null) return;
  const encerrou = new Promise((r) => servidor.once("exit", r));
  servidor.kill("SIGTERM");
  await encerrou;
}
