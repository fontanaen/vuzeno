import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("select");

describe("Select", () => {
  it("selects an option and shows it in the trigger", async ({ page, mountExample }) => {
    await mountExample("select/basic");
    const trigger = page.getByRole("combobox", { name: "Framework" });
    await trigger.click();
    await page.getByRole("option", { name: "Vue" }).click();
    await expect(trigger).toContainText("Vue");
    await expect(page.getByRole("listbox")).toHaveCount(0);
  });

  it("selects with the keyboard", async ({ page, mountExample, press, type }) => {
    await mountExample("select/basic");
    const trigger = page.getByRole("combobox", { name: "Framework" });
    await trigger.focus();
    await press("ArrowDown");
    await expect(page.getByRole("listbox")).toBeVisible();
    await type("so");
    await press("Enter");
    await expect(trigger).toContainText("Solid");
  });
});
