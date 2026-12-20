import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("tabs");

describe("Tabs", () => {
  it("switches panels with the mouse and the keyboard", async ({ page, mountExample, press }) => {
    await mountExample("tabs/basic");
    await page.getByRole("tab", { name: "Password" }).click();
    await expect(page.getByRole("tabpanel", { name: "Password" })).toContainText("Change your password here.");
    await press("ArrowRight");
    await expect(page.getByRole("tab", { name: "Billing" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel", { name: "Billing" })).toContainText("Manage your billing");
  });
});
