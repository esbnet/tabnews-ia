# AGENTS.md

Este arquivo dá contexto a agentes de código sobre este repositório.

## Stack

- **Next.js 16.2.12** (App Router)
- **React 19**
- **Tailwind CSS v4** (via `@tailwindcss/postcss`)
- JavaScript (sem TypeScript)

## Comandos

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm start       # servir o build
npm run lint    # ESLint (eslint-config-next/core-web-vitals)
npm run lint:fix
npm run format        # Prettier (com ordenação de classes do Tailwind)
npm run format:check
npm test        # Vitest: faz o build, sobe o servidor, testa as páginas e desliga o servidor
```

## Convenções

- O idioma do projeto e da interface é português (pt-BR).
- Hook de pre-commit (Husky + lint-staged): roda `eslint --fix` e `prettier --write` nos arquivos em stage; erros de ESLint bloqueiam o commit.

## Testes E2E de rotas

- Toda rota HTTP deve ter um teste E2E em `tests/` que faça uma requisição HTTP ao servidor iniciado pelo setup do Vitest; não invoque o handler diretamente.
- Quando a rota consultar o banco, o teste deve usar PostgreSQL real via `DATABASE_URL`, sem mockar o banco. O setup carrega a configuração local de ambiente e o CI deve provisionar um banco para os testes.
