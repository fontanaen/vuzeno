import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("date-picker");

describe("DatePicker", () => {
  it("selects a day and closes", async ({ page, mountFixture }) => {
    await mountFixture("date-picker/march2026");
    await page.getByRole("button", { name: /calendar/i }).click();
    await page.getByRole("button", { name: /March 17, 2026/ }).click();
    await expect(page.getByRole("textbox")).toHaveValue("03/17/2026");
    await expect(page.getByRole("grid")).toHaveCount(0);
  });
});
