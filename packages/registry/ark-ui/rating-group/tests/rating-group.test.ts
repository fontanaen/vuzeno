import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("rating-group");

describe("RatingGroup", () => {
  it("rates with the mouse and the keyboard", async ({ page, mountExample, press }) => {
    await mountExample("rating-group/basic");
    await expect(page.getByRole("radio", { name: "3 stars" })).toBeChecked();
    await page.getByRole("radio", { name: "5 stars" }).click();
    await expect(page.getByRole("radio", { name: "5 stars" })).toBeChecked();
    await press("ArrowLeft");
    await expect(page.getByRole("radio", { name: "4 stars" })).toBeChecked();
  });
});
