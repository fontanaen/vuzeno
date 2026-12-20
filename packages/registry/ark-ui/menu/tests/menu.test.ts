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

  it("closes once an item is selected", async ({ page, mountExample }) => {
    await mountExample("menu/basic");
    await page.getByRole("button", { name: "File" }).click();
    await page.getByRole("menuitem", { name: "Save", exact: true }).click();
    await expect(page.getByRole("menu")).toHaveCount(0);
  });

  it("closes once a radio item is selected", async ({ page, mountExample }) => {
    await mountExample("menu/radio-group");
    await page.getByRole("button", { name: "Sort" }).click();
    await page.getByRole("menuitemradio", { name: "Size" }).click();
    await expect(page.getByRole("menu")).toHaveCount(0);
  });

  it("stays open when closeOnSelect is false", async ({ page, mountFixture, emitted }) => {
    await mountFixture("menu/staysOpen");
    await page.getByRole("button", { name: "File" }).click();
    await page.getByRole("menuitem", { name: "New" }).click();
    await expect.poll(() => emitted("select")).toHaveLength(1);
    await page.evaluate(() => window.testPage.nextFrames());
    await expect(page.getByRole("menu")).toBeVisible();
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
