import { describe, describeExamples, expect, it, slot } from "../../../tests/component";

await describeExamples("sidebar");

describe("Sidebar", () => {
  it("collapses and expands from its trigger", async ({ page, mountExample }) => {
    await mountExample("sidebar/basic");
    const sidebar = page.locator(slot("sidebar"));
    await expect(sidebar).toHaveAttribute("data-state", "expanded");
    await page.locator(slot("sidebar-trigger")).click();
    await expect(sidebar).toHaveAttribute("data-state", "collapsed");
    await page.locator(slot("sidebar-trigger")).click();
    await expect(sidebar).toHaveAttribute("data-state", "expanded");
  });
});
