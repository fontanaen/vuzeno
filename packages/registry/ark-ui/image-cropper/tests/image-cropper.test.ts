import { describe, describeExamples, expect, it, slot } from "../../../tests/component";

await describeExamples("image-cropper");

describe("ImageCropper", () => {
  it("renders a selection with its eight handles", async ({ page, mountExample }) => {
    await mountExample("image-cropper/basic");
    await expect(page.getByAltText("Sample")).toBeAttached();
    await expect(page.locator(slot("image-cropper-selection"))).toHaveCount(1);
    await expect(page.locator(slot("image-cropper-handle"))).toHaveCount(8);
  });
});
