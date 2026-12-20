import { describe, describeExamples, expect, it, slot } from "../../../tests/component";

await describeExamples("timeline");

describe("Timeline", () => {
  it("renders one item per entry", async ({ page, mountFixture }) => {
    await mountFixture("timeline/twoEntries");
    await expect(page.locator(slot("timeline-item"))).toHaveCount(2);
    await expect(page.getByText("Merged")).toBeVisible();
  });
});
