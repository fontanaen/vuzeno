import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("progress-linear");

describe("ProgressLinear", () => {
  it("exposes its value and fills the track", async ({ page, mountFixture }) => {
    await mountFixture("progress-linear/quarter");
    await expect(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "25");
    const filled = await page.getByRole("progressbar").evaluate((track) => track.firstElementChild!.getBoundingClientRect().width / track.getBoundingClientRect().width);
    expect(filled).toBeCloseTo(0.25, 1);
  });
});
