import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("toast");

describe("Toast", () => {
  it("shows a toast and dismisses it", async ({ page, mountExample }) => {
    await mountExample("toast/basic");
    await page.getByRole("button", { name: "Schedule meeting" }).click();
    await expect(page.getByText("Scheduled for tomorrow", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Dismiss notification" }).click();
    await expect(page.getByText("Scheduled for tomorrow", { exact: true })).toHaveCount(0);
  });
});
