import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("date-input");

describe("DateInput", () => {
  it("fills its segments from the keyboard", async ({ page, mountExample, type }) => {
    await mountExample("date-input/basic");
    const month = page.getByRole("spinbutton", { name: "Month" });
    await month.click();
    await type("12");
    await expect(page.getByRole("spinbutton", { name: "Day" })).toBeFocused();
    await type("25");
    await type("2026");
    await expect(month).toHaveAttribute("aria-valuenow", "12");
    await expect(page.getByRole("spinbutton", { name: "Day" })).toHaveAttribute("aria-valuenow", "25");
    await expect(page.getByRole("spinbutton", { name: "Year" })).toHaveAttribute("aria-valuenow", "2026");
  });
});
