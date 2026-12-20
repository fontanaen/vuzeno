import { describe, describeExamples, expect, it, slot } from "../../../tests/component";

await describeExamples("editable");

describe("Editable", () => {
  it("saves with Enter and reverts with Escape", async ({ page, mountExample, press }) => {
    await mountExample("editable/basic");
    const edit = page.getByRole("button", { name: "edit" }).first();
    await edit.click();
    await page.getByRole("textbox").fill("Bonjour");
    await press("Enter");
    await expect(page.locator(slot("editable-preview"))).toContainText("Bonjour");

    await edit.click();
    await page.getByRole("textbox").fill("Discarded");
    await press("Escape");
    await expect(page.locator(slot("editable-preview"))).toContainText("Bonjour");
  });
});
