import { describe, expect, inject, test } from "vitest";
import { Client } from "pg";

const urlBase = inject("urlBase");

describe("páginas", () => {
  test("a home retorna 200 e mostra “Em Construção”", async () => {
    const resposta = await fetch(`${urlBase}/`);

    expect(resposta.status).toBe(200);
    // O HTML traz o CSS embutido; comparar um booleano evita despejar a página
    // inteira na mensagem de erro.
    const html = await resposta.text();
    expect(
      html.includes("Em Construção"),
      "a home não mostra “Em Construção”",
    ).toBe(true);
  });

  test("um endereço que não existe retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });

  test("a rota de status retorna data, versão e métricas do banco", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const dados = await resposta.json();

    expect(resposta.status).toBe(200);
    expect(new Date(dados.date).toISOString()).toBe(dados.date);
    expect(dados.version).toBe("1.0.0");
    expect(dados.database.max_connections).toBeGreaterThan(0);
    expect(dados.database.open_connections).toBeGreaterThan(0);
  });

  test("a rota de status retorna a versão do banco", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const dados = await resposta.json();
    const cliente = new Client({ connectionString: process.env.DATABASE_URL });

    await cliente.connect();
    try {
      const resultado = await cliente.query(
        "SELECT current_setting('server_version') AS version",
      );

      expect(dados.database.version).toBe(resultado.rows[0].version);
    } finally {
      await cliente.end();
    }
  });
});
