import { defineConfig } from "vitest/config";

// Retired components (src/retired) keep their code and tests for reference, but are not run.
export default defineConfig({
  test: { exclude: ["**/node_modules/**", "src/retired/**", "e2e/**"] },
});
