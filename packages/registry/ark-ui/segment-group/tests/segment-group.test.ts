import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("segment-group");

describe("SegmentGroup", () => {
  it("moves the indicator under the selected item", async () => {
    await render(Basic);
    const indicator = () => document.querySelector('[data-part="indicator"]')!.getBoundingClientRect().left;
    const before = indicator();
    await page.getByText("Svelte").click();
    await expect.element(page.getByRole("radio", { name: "Svelte" })).toBeChecked();
    await expect.poll(indicator).toBeGreaterThan(before);
  });
});
