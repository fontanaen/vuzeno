import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("json-tree-view");

describe("JsonTreeView", () => {
  it("expands a nested value", async ({ page, mountExample }) => {
    await mountExample("json-tree-view/basic");
    await expect(page.getByRole("tree")).toBeVisible();
    await expect(page.getByRole("treeitem", { name: /John Doe/ }).last()).toBeVisible();
    await expect(page.getByRole("treeitem", { name: /^city/ })).toHaveCount(0);
    await page.getByRole("treeitem", { name: /^address/ }).click();
    await expect(page.getByRole("treeitem", { name: /^city/ })).toBeVisible();
  });
});
