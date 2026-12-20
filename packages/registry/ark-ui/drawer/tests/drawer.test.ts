import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("drawer");

describe("Drawer", () => {
  it("opens, and closes on Escape", async () => {
    await render(Basic);
    await page.getByRole("button", { name: "Open" }).first().click();
    const drawer = page.getByRole("dialog", { name: "Drawer Title" });
    await expect.element(drawer).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect.element(drawer).not.toBeInTheDocument();
  });
});
