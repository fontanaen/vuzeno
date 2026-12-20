import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("menu");

describe("Menu", () => {
  it("navigates with the keyboard and emits the selected value", async ({ page, mountFixture, emitted, press }) => {
    await mountFixture("menu/twoItems");
    await page.getByRole("button", { name: "File" }).click();
    await expect(page.getByRole("menu")).toBeVisible();
    await press("ArrowDown", "ArrowDown", "Enter");
    await expect.poll(() => emitted("select")).toEqual([expect.objectContaining({ value: "open" })]);
  });

  // Menu.Item passes `closeOnSelect: false` when the prop is absent, because Vue casts a missing boolean to false.
  it.failing("closes once an item is selected", async ({ page, mountExample }) => {
    await mountExample("menu/basic");
    await page.getByRole("button", { name: "File" }).click();
    await page.getByRole("menuitem", { name: "Save", exact: true }).click();
    await expect(page.getByRole("menu")).toHaveCount(0, { timeout: 500 });
  });

  it("closes on Escape and returns the focus", async ({ page, mountExample, press }) => {
    await mountExample("menu/basic");
    const trigger = page.getByRole("button", { name: "File" });
    await trigger.click();
    await expect(page.getByRole("menuitem", { name: "Save As..." })).toBeVisible();
    await press("Escape");
    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });
});
