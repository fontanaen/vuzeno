import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("table");

describe("Table", () => {
  it("renders a semantic table and merges the class", async ({ page, mountFixture }) => {
    await mountFixture("table/invoices");
    await expect(page.locator("thead th", { hasText: "Invoice" })).toBeVisible();
    await expect(page.getByRole("cell", { name: "INV001" })).toContainClass("font-bold");
  });
});
