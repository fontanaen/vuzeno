import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("json-tree-view");

describe("JsonTreeView", () => {
  it("expands a nested value", async () => {
    await render(Basic);
    await expect.element(page.getByRole("tree")).toBeVisible();
    await expect.element(page.getByRole("treeitem", { name: /John Doe/ }).last()).toBeVisible();
    await expect.element(page.getByRole("treeitem", { name: /^city/ })).not.toBeInTheDocument();
    await page.getByRole("treeitem", { name: /^address/ }).click();
    await expect.element(page.getByRole("treeitem", { name: /^city/ })).toBeVisible();
  });
});
