import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("marquee");

describe("Marquee", () => {
  it("hides the duplicated content from assistive technology", async () => {
    await render(Basic);
    const copies = page.getByText("Banana").elements();
    expect(copies.length).toBeGreaterThan(1);
    expect(copies.filter((copy) => !copy.closest("[aria-hidden='true']"))).toHaveLength(1);
  });
});
