import { afterAll, beforeAll, describe, expect, it, spyOn } from "bun:test";
import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import { getExamples } from "./examples";
import { knownServerErrors } from "./known-issues";

const examples = await getExamples();

// The docs are prerendered and Nuxt apps render on the server, so nothing may touch `window` or `document` in setup.
describe("server rendering", () => {
  // The browser tests already report the Vue warnings.
  beforeAll(() => void spyOn(console, "warn").mockImplementation(() => {}));
  afterAll(() => void spyOn(console, "warn").mockRestore());

  for (const { id, path } of examples) {
    it(id, async () => {
      const { default: example } = await import(path);
      const render = renderToString(createSSRApp(example));
      const knownError = knownServerErrors[id];
      if (knownError) {
        await expect(render, "renders now, remove it from tests/known-issues.ts").rejects.toThrow(knownError);
      } else {
        expect(await render).toBeString();
      }
    });
  }
});
