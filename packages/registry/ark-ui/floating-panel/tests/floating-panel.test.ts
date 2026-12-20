import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("floating-panel");

describe("FloatingPanel", () => {
  it("toggles the panel from its trigger", async ({ page, mountExample }) => {
    await mountExample("floating-panel/basic");
    const trigger = page.getByRole("button", { name: "Toggle Panel" });
    await trigger.click();
    await expect(page.getByText("Some content")).toBeVisible();
    await trigger.click();
    await expect(page.getByText("Some content")).not.toBeVisible();
  });

  it("hides its body when minimized", async ({ page, mountExample }) => {
    await mountExample("floating-panel/basic");
    await page.getByRole("button", { name: "Toggle Panel" }).click();
    await page.getByRole("button", { name: "Minimize window" }).click();
    await expect(page.getByText("Some content")).not.toBeVisible();
  });
});
