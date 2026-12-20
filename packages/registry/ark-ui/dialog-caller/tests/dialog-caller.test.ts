import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("dialog-caller");

describe("DialogCaller", () => {
  it("resolves the call when the user confirms", async ({ page, mountFixture }) => {
    await mountFixture("dialog-caller/withHost");
    const row = page.getByRole("row", { name: /Design specs/ });
    await row.getByRole("button").click();
    await expect(page.getByRole("dialog", { name: "Delete Design specs?" })).toBeVisible();

    await page.getByRole("button", { name: "Delete" }).click();
    await expect(row).toHaveCount(0);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  it("leaves everything in place when the user cancels", async ({ page, mountFixture }) => {
    await mountFixture("dialog-caller/withHost");
    const row = page.getByRole("row", { name: /Design specs/ });
    await row.getByRole("button").click();
    await page.getByRole("button", { name: "Cancel" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(row).toBeVisible();
  });
});
