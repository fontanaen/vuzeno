import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("segment-group");

describe("SegmentGroup", () => {
  it("moves the indicator under the selected item", async ({ page, mountExample }) => {
    await mountExample("segment-group/basic");
    const indicator = async () => (await page.locator('[data-part="indicator"]').boundingBox())!.x;
    const before = await indicator();
    await page.getByText("Svelte").click();
    await expect(page.getByRole("radio", { name: "Svelte" })).toBeChecked();
    await expect.poll(indicator).toBeGreaterThan(before);
  });
});
