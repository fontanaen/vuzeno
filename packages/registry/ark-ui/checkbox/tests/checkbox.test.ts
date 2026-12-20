import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("checkbox");

describe("Checkbox", () => {
  it("toggles from its label", async ({ page, mountExample }) => {
    await mountExample("checkbox/basic");
    const checkbox = page.getByRole("checkbox", { name: "Checkbox" });
    await expect(checkbox).not.toBeChecked();
    await page.getByText("Checkbox").click();
    await expect(checkbox).toBeChecked();
  });

  it("supports v-model", async ({ page, mountFixture }) => {
    await mountFixture("checkbox/vModel");
    await page.getByText("Terms").click();
    await expect(page.getByRole("status")).toHaveText("true");
    await page.getByRole("button", { name: "Reset" }).click();
    await expect(page.getByRole("checkbox")).not.toBeChecked();
  });
});
