import { describe, describeExamples, expect, it, slot } from "../../../tests/component";

await describeExamples("color-picker");

describe("ColorPicker", () => {
  it("opens, and follows the hex input", async ({ page, mountExample, press }) => {
    await mountExample("color-picker/basic");
    const hex = page.getByRole("textbox").first();
    await expect(hex).toHaveValue("#EB5E41");

    await hex.fill("#00ff00");
    await press("Enter");
    await page.locator(slot("color-picker-trigger")).click();
    await expect(page.getByRole("slider", { name: "hue" })).toHaveAttribute("aria-valuenow", "120");
  });
});
