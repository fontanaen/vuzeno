import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("autocomplete");

describe("Autocomplete", () => {
  it("filters the options and selects one", async ({ page, mountExample }) => {
    await mountExample("autocomplete/basic");
    const input = page.getByRole("combobox");
    await input.fill("an");
    await expect(page.getByRole("option", { name: "Banana" })).toBeVisible();
    await expect(page.getByRole("option", { name: "Cherry" })).toHaveCount(0);

    await page.getByRole("option", { name: "Banana" }).click();
    await expect(input).toHaveValue("Banana");
    await expect(page.getByRole("option", { name: "Banana" })).toHaveCount(0);
  });

  it("shows the empty state when nothing matches", async ({ page, mountExample }) => {
    await mountExample("autocomplete/basic");
    await page.getByRole("combobox").fill("zzz");
    await expect(page.getByText("No results found")).toBeVisible();
  });
});
