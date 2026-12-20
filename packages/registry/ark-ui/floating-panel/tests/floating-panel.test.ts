import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("floating-panel");

describe("FloatingPanel", () => {
  it("toggles the panel from its trigger", async () => {
    await render(Basic);
    const trigger = page.getByRole("button", { name: "Toggle Panel" });
    await trigger.click();
    await expect.element(page.getByText("Some content")).toBeVisible();
    await trigger.click();
    await expect.element(page.getByText("Some content")).not.toBeVisible();
  });

  it("hides its body when minimized", async () => {
    await render(Basic);
    await page.getByRole("button", { name: "Toggle Panel" }).click();
    await page.getByRole("button", { name: "Minimize window" }).click();
    await expect.element(page.getByText("Some content")).not.toBeVisible();
  });
});
