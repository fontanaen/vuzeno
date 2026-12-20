import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("listbox");

describe("Listbox", () => {
  it("selects with the mouse and the keyboard", async ({ page, mountExample, press }) => {
    await mountExample("listbox/basic");
    const canada = page.getByRole("option", { name: "Canada" });
    await canada.click();
    await expect(canada).toHaveAttribute("aria-selected", "true");

    await press("ArrowDown", "Enter");
    await expect(page.getByRole("option", { name: "Australia" })).toHaveAttribute("aria-selected", "true");
    await expect(canada).toHaveAttribute("aria-selected", "false");
  });
});
