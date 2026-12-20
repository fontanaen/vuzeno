import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("sidebar");

describe("Sidebar", () => {
  it("collapses and expands from its trigger", async () => {
    await render(Basic);
    const sidebar = page.getBySlot("sidebar");
    await expect.element(sidebar).toHaveAttribute("data-state", "expanded");
    await page.getBySlot("sidebar-trigger").click();
    await expect.element(sidebar).toHaveAttribute("data-state", "collapsed");
    await page.getBySlot("sidebar-trigger").click();
    await expect.element(sidebar).toHaveAttribute("data-state", "expanded");
  });
});
