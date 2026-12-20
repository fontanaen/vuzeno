import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Short from "../examples/short.vue";

await describeExamples("filters");

describe("Filters", () => {
  it("renders one item per filter and clears them", async () => {
    await render(Short);
    await expect.element(page.getByRole("textbox")).toHaveValue("Alice");
    expect(page.getBySlot("filters-item").elements()).toHaveLength(3);
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect.poll(() => page.getBySlot("filters-item").elements()).toHaveLength(0);
  });
});
