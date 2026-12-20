import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("toggle-group");

describe("ToggleGroup", () => {
  it("keeps one item pressed", async ({ page, mountExample }) => {
    await mountExample("toggle-group/basic");
    const items = page.getByRole("radio");
    await expect(items.nth(0)).toBeChecked();
    await items.nth(2).click();
    await expect(items.nth(2)).toBeChecked();
    await expect(items.nth(0)).not.toBeChecked();
  });
});
