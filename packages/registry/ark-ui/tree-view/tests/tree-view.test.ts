import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("tree-view");

describe("TreeView", () => {
  it("expands a branch and moves with the keyboard", async ({ page, mountExample, press }) => {
    await mountExample("tree-view/basic");
    const branch = page.getByRole("treeitem").first();
    await expect(branch).toHaveAttribute("aria-expanded", "false");
    await page.getByRole("tree").getByRole("button").first().click();
    await expect(branch).toHaveAttribute("aria-expanded", "true");
    await press("ArrowLeft");
    await expect(branch).toHaveAttribute("aria-expanded", "false");
  });
});
