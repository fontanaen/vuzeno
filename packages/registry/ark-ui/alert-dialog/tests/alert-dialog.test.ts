import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("alert-dialog");

describe("AlertDialog", () => {
  it("opens as an alertdialog and closes with Cancel", async ({ page, mountExample }) => {
    await mountExample("alert-dialog/basic");
    await page.getByRole("button", { name: "Delete Account" }).click();
    const dialog = page.getByRole("alertdialog", { name: "Are you absolutely sure?" });
    await expect(dialog).toBeVisible();

    await dialog.getByRole("button", { name: "Cancel" }).click();
    await expect(dialog).toHaveCount(0);
  });

  it("stays open when the backdrop is clicked", async ({ page, mountExample }) => {
    await mountExample("alert-dialog/basic");
    await page.getByRole("button", { name: "Delete Account" }).click();
    const dialog = page.getByRole("alertdialog");
    await expect(dialog).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(dialog).toBeVisible();
  });
});
