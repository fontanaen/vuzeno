import { describe, expect, it } from "vitest";
import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import { getExamples } from "./example-modules";
import { knownServerErrors } from "./known-issues";

const examples = await getExamples();

// The docs are prerendered and Nuxt apps render on the server, so nothing may touch `window` or `document` in setup.
describe("server rendering", () => {
  it.each(examples)("$id", async ({ id, load }) => {
    const { default: example } = await load();
    const render = renderToString(createSSRApp(example));
    const knownError = knownServerErrors[id];
    if (knownError) {
      await expect(render, "renders now, remove it from tests/known-issues.ts").rejects.toThrow(knownError);
    } else {
      await expect(render).resolves.toEqual(expect.any(String));
    }
  });
});
