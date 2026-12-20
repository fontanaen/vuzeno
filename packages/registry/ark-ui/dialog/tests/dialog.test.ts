import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("dialog");

describe("Dialog", () => {
  it("traps focus, closes on Escape and returns the focus", async ({ page, mountExample, press }) => {
    await mountExample("dialog/basic");
    const trigger = page.getByRole("button", { name: "Open Dialog" });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Welcome Back" });
    await expect(dialog).toBeVisible();
    const hasFocus = () => dialog.evaluate((element) => element.contains(document.activeElement));
    await expect.poll(hasFocus).toBe(true);
    for (let presses = 0; presses < 5; presses++) {
      await press("Tab");
      expect(await hasFocus()).toBe(true);
    }

    await press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  it("closes from its close button", async ({ page, mountExample }) => {
    await mountExample("dialog/basic");
    await page.getByRole("button", { name: "Open Dialog" }).click();
    await page.getByRole("button", { name: "Close" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
});
