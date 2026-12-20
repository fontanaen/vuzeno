import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("number-input");

describe("NumberInput", () => {
  it("steps with its buttons and the keyboard", async ({ page, mountExample, press }) => {
    await mountExample("number-input/basic");
    const input = page.getByRole("spinbutton", { name: "Label" });
    await input.fill("5");
    await page.getByRole("button", { name: "increment value" }).click();
    await expect(input).toHaveValue("6");
    await page.getByRole("button", { name: "decrease value" }).click();
    await expect(input).toHaveValue("5");
    await input.click();
    await press("ArrowUp");
    await expect(input).toHaveValue("6");
  });
});
