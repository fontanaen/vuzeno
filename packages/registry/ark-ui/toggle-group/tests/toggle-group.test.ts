import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("toggle-group");

describe("ToggleGroup", () => {
  it("keeps one item pressed", async () => {
    await render(Basic);
    const items = page.getByRole("radio");
    await expect.element(items.nth(0)).toBeChecked();
    await items.nth(2).click();
    await expect.element(items.nth(2)).toBeChecked();
    await expect.element(items.nth(0)).not.toBeChecked();
  });
});
