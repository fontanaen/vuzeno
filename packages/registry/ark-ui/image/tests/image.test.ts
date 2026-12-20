import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("image");

describe("Image", () => {
  it("replaces the loading state with the image", async ({ page, mountFixture, emitted }) => {
    await mountFixture("image/remote");
    await expect.poll(async () => (await emitted("stateChange")).at(-1)).toMatchObject({ state: "success" });
    await expect(page.getByText("Loading")).toHaveCount(0);
  });

  it("shows the error state when the image cannot load", async ({ page, mountFixture }) => {
    await mountFixture("image/broken");
    await expect(page.getByText("Failed")).toBeVisible();
  });
});
