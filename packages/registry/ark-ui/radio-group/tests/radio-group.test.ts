import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("radio-group");

describe("RadioGroup", () => {
  it("selects one item at a time", async ({ page, mountExample, press }) => {
    await mountExample("radio-group/basic");
    await expect(page.getByRole("radio", { name: "React" })).toBeChecked();
    await page.getByText("Solid").click();
    await expect(page.getByRole("radio", { name: "Solid" })).toBeChecked();
    await expect(page.getByRole("radio", { name: "React" })).not.toBeChecked();
    await press("ArrowDown");
    await expect(page.getByRole("radio", { name: "Vue" })).toBeChecked();
  });
});
