import { describe, expect, inject, test } from "vitest";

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
});
