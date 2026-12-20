import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";
import { drag, resetMouse, stubNetwork } from "./tests/commands.ts";
import { registryDependencies } from "./tests/dependencies.ts";

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  test: {
    silent: "passed-only",
    projects: [
      {
        // Everything with a DOM runs in Chromium: jsdom and happy-dom have no layout, ResizeObserver or trusted input.
        extends: true,
        // Pre-bundle every dependency up front. Discovering one mid-run makes Vite reload the page and fails the running tests.
        optimizeDeps: {
          include: ["axe-core", "vitest-browser-vue", ...registryDependencies(path.join(import.meta.dirname, "ark-ui"))],
        },
        test: {
          name: "browser",
          include: ["ark-ui/*/tests/*.test.ts"],
          setupFiles: ["./tests/setup.browser.ts"],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: "chromium" }],
            viewport: { width: 1280, height: 800 },
            screenshotFailures: false,
            commands: { drag, resetMouse, stubNetwork },
          },
        },
      },
      {
        extends: true,
        test: {
          name: "node",
          environment: "node",
          include: ["tests/*.test.ts"],
        },
      },
    ],
  },
});
