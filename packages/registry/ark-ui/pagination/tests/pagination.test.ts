import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("pagination");

describe("Pagination", () => {
  it("changes page from an item and the next trigger", async ({ page, mountExample }) => {
    await mountExample("pagination/basic");
    const current = page.locator('[aria-current="page"]');
    await expect(current).toHaveText("1");
    await page.getByRole("button", { name: "page 3", exact: true }).click();
    await expect(current).toHaveText("3");
    await page.getByRole("button", { name: "next page" }).click();
    await expect(current).toHaveText("4");
  });
});
