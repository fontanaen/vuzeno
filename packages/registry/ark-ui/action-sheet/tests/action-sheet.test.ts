import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("action-sheet");

describe("ActionSheet", () => {
  it("opens from its trigger and closes with Cancel", async ({ page, mountExample }) => {
    await mountExample("action-sheet/basic");
    await page.getByRole("button", { name: "Open with trigger" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();

    await page.getByRole("button", { name: "Cancel" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  it("resolves show() with the selected option", async ({ page, mountExample }) => {
    await mountExample("action-sheet/basic");
    await page.getByRole("button", { name: "Open with Provider" }).click();
    await page.getByText("Option 2").click();
    await expect(page.getByText("Option selected")).toBeVisible();
    await expect(page.getByText("option2")).toBeVisible();
  });

  it("resolves show() as cancelled on Escape", async ({ page, mountExample, press }) => {
    await mountExample("action-sheet/basic");
    await page.getByRole("button", { name: "Open with Provider" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await press("Escape");
    await expect(page.getByText("Action cancelled")).toBeVisible();
  });
});
