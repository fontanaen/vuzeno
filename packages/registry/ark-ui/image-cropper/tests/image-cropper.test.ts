import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("image-cropper");

describe("ImageCropper", () => {
  it("renders a selection with its eight handles", async () => {
    await render(Basic);
    await expect.element(page.getByAltText("Sample")).toBeInTheDocument();
    expect(page.getBySlot("image-cropper-selection").elements()).toHaveLength(1);
    expect(page.getBySlot("image-cropper-handle").elements()).toHaveLength(8);
  });
});
