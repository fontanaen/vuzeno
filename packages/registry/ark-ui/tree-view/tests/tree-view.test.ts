import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("tree-view");

describe("TreeView", () => {
  it("expands a branch and moves with the keyboard", async () => {
    await render(Basic);
    const branch = page.getByRole("treeitem").first();
    await expect.element(branch).toHaveAttribute("aria-expanded", "false");
    await page.getByRole("tree").getByRole("button").first().click();
    await expect.element(branch).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{ArrowLeft}");
    await expect.element(branch).toHaveAttribute("aria-expanded", "false");
  });
});
