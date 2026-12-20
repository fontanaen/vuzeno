import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("progress-circular");

describe("ProgressCircular", () => {
  it("exposes its value", async ({ page, mountExample }) => {
    await mountExample("progress-circular/basic");
    await expect(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "42");
    await expect(page.getByText("42%")).toBeVisible();
  });
});
