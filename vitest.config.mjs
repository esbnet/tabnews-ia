import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Faz o build, sobe o servidor antes dos testes e o desliga no fim.
    globalSetup: ["./tests/global-setup.mjs"],
    include: ["tests/**/*.test.mjs"],
  },
});
