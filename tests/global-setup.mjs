import { spawn, spawnSync } from "node:child_process";
import { createServer } from "node:net";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");
const { loadEnvConfig } = require("@next/env");

const TEMPO_LIMITE_MS = 30_000;

function portaLivre() {
  return new Promise((resolve, reject) => {
    const servidor = createServer();
    servidor.unref();
    servidor.on("error", reject);
    servidor.listen(0, "127.0.0.1", () => {
      const { port } = servidor.address();
      servidor.close(() => resolve(port));
    });
  });
}

async function aguardarServidor(url, processo) {
  const limite = Date.now() + TEMPO_LIMITE_MS;
  while (Date.now() < limite) {
    if (processo.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${processo.exitCode}).`,
      );
    }
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE_MS / 1000}s.`);
}

function desligar(processo) {
  return new Promise((resolve) => {
    if (processo.exitCode !== null || processo.signalCode !== null) {
      resolve();
      return;
    }
    processo.once("exit", resolve);
    // Encerra o grupo de processos inteiro (o servidor e eventuais filhos).
    process.kill(-processo.pid, "SIGTERM");
  });
}

export default async function setup(project) {
  const nodeEnv = process.env.NODE_ENV;
  process.env.NODE_ENV = "development";
  try {
    loadEnvConfig(process.cwd(), true);
  } finally {
    if (nodeEnv === undefined) {
      delete process.env.NODE_ENV;
    } else {
      process.env.NODE_ENV = nodeEnv;
    }
  }

  if (!process.env.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL é obrigatório para executar os testes E2E com PostgreSQL.",
    );
  }

  const build = spawnSync(process.execPath, [nextBin, "build"], {
    stdio: "inherit",
  });
  if (build.status !== 0) {
    throw new Error(`O build falhou (código ${build.status}).`);
  }

  const porta = await portaLivre();
  const urlBase = `http://127.0.0.1:${porta}`;

  const servidor = spawn(
    process.execPath,
    [nextBin, "start", "-p", String(porta), "-H", "127.0.0.1"],
    { stdio: "ignore", detached: true },
  );

  try {
    await aguardarServidor(urlBase, servidor);
  } catch (erro) {
    await desligar(servidor);
    throw erro;
  }

  project.provide("urlBase", urlBase);

  return () => desligar(servidor);
}
