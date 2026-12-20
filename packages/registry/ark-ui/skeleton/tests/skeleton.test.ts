import { describe, describeExamples, expect, it, slot } from "../../../tests/component";

await describeExamples("skeleton");

describe("Skeleton", () => {
  it("merges the class", async ({ page, mountFixture }) => {
    await mountFixture("skeleton/withClass");
    await expect(page.locator(slot("skeleton"))).toContainClass("size-12");
    expect(await page.locator(slot("skeleton")).boundingBox()).toMatchObject({ width: 48 });
  });
});
