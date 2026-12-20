import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("timer");

describe("Timer", () => {
  it("starts, pauses and resumes", async ({ page, mountExample }) => {
    await mountExample("timer/basic");
    await expect(page.getByRole("button", { name: "Pause" })).toHaveCount(0);
    await page.getByRole("button", { name: "Play" }).click();
    await page.getByRole("button", { name: "Pause" }).click();
    await expect(page.getByRole("button", { name: "Resume" })).toBeVisible();
  });
});
