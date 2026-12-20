import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("switch");

describe("Switch", () => {
  it("toggles from its label and the keyboard", async ({ page, mountExample, press }) => {
    await mountExample("switch/basic");
    const toggle = page.getByRole("checkbox", { name: "Label" });
    await page.getByText("Label").click();
    await expect(toggle).toBeChecked();
    await press("Space");
    await expect(toggle).not.toBeChecked();
  });
});
