import { describe, describeExamples, expect, it, slot } from "../../../tests/component";

await describeExamples("filters");

describe("Filters", () => {
  it("renders one item per filter and clears them", async ({ page, mountExample }) => {
    await mountExample("filters/short");
    await expect(page.getByRole("textbox")).toHaveValue("Alice");
    await expect(page.locator(slot("filters-item"))).toHaveCount(3);
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(page.locator(slot("filters-item"))).toHaveCount(0);
  });
});
