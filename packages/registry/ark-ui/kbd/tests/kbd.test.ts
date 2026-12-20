import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("kbd");

describe("Kbd", () => {
  it("renders kbd elements", async () => {
    await render(Basic);
    expect(page.getByText("Ctrl").element().tagName).toBe("KBD");
  });
});
