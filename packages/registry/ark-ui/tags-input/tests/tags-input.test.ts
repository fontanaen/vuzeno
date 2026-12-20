import { describe, describeExamples, expect, it, slot } from "../../../tests/component";

await describeExamples("tags-input");

describe("TagsInput", () => {
  it("adds tags with Enter and removes them", async ({ page, mountExample, press, type }) => {
    await mountExample("tags-input/basic");
    await page.getByPlaceholder("Add Framework").click();
    await type("Vue");
    await press("Enter");
    await type("Nuxt");
    await press("Enter");
    const items = page.locator(slot("tags-input-item"));
    await expect(items).toHaveCount(2);

    await page.getByRole("button", { name: /delete tag vue/i }).click();
    await expect(items).toHaveCount(1);
    await expect(items).toContainText("Nuxt");
  });
});
