import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("angle-slider");

describe("AngleSlider", () => {
  it("changes the angle with the keyboard", async ({ page, mountExample, press }) => {
    await mountExample("angle-slider/basic");
    const slider = page.getByRole("slider");
    await slider.focus();
    await press("ArrowRight", "ArrowRight");
    await expect(slider).toHaveAttribute("aria-valuenow", "2");
  });
});
