import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("drawer");

describe("Drawer", () => {
  it("opens, and closes on Escape", async ({ page, mountExample, press }) => {
    await mountExample("drawer/basic");
    await page.getByRole("button", { name: "Open" }).first().click();
    const drawer = page.getByRole("dialog", { name: "Drawer Title" });
    await expect(drawer).toBeVisible();
    await press("Escape");
    await expect(drawer).toHaveCount(0);
  });
});
