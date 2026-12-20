import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("badge");

describe("Badge", () => {
  it("applies the variant and merges the class", async ({ page, mountFixture }) => {
    await mountFixture("badge/variants");
    const badge = page.getByText("Error");
    await expect(badge).toContainClass("px-10");
    expect(await badge.getAttribute("class")).not.toBe(await page.getByText("Default").getAttribute("class"));
  });
});
