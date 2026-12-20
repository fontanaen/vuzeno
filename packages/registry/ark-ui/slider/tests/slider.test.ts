import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("slider");

describe("Slider", () => {
  it("changes its value with the keyboard", async ({ page, mountExample, press }) => {
    await mountExample("slider/basic");
    const thumb = page.getByRole("slider");
    await expect(thumb).toHaveAttribute("aria-valuenow", "40");
    await thumb.focus();
    await press("ArrowRight");
    await expect(thumb).toHaveAttribute("aria-valuenow", "41");
    await press("End");
    await expect(thumb).toHaveAttribute("aria-valuenow", "100");
  });
});
