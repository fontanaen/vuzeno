import { describe, expect, it, vi } from "vitest";
import { page } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { Image } from "../index";

await describeExamples("image");

describe("Image", () => {
  it("replaces the loading state with the image", async () => {
    const onStateChange = vi.fn();
    await render(() => h(Image.Root, { onStateChange }, () => [h(Image.Source, { src: "https://example.com/photo.png", alt: "Photo" }), h(Image.Loading, () => "Loading")]));
    await expect.poll(() => onStateChange.mock.lastCall?.[0].state).toBe("success");
    await expect.element(page.getByText("Loading")).not.toBeInTheDocument();
  });

  it("shows the error state when the image cannot load", async () => {
    await render(() => h(Image.Root, () => [h(Image.Source, { src: "data:image/png;base64,broken", alt: "Photo" }), h(Image.Error, () => "Failed")]));
    await expect.element(page.getByText("Failed")).toBeVisible();
  });
});
