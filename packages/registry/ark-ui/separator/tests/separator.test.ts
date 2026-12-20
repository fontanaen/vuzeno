import { describe, describeExamples, expect, it, slot } from "../../../tests/component";

await describeExamples("separator");

describe("Separator", () => {
  it("follows its orientation", async ({ page, mountFixture }) => {
    await mountFixture("separator/vertical");
    const separator = page.locator(slot("separator"));
    await expect(separator).toHaveAttribute("data-orientation", "vertical");
    expect(await separator.boundingBox()).toMatchObject({ width: 1, height: 160 });
  });
});
