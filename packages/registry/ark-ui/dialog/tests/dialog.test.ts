import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("dialog");

describe("Dialog", () => {
  it("traps focus, closes on Escape and returns the focus", async () => {
    await render(Basic);
    const trigger = page.getByRole("button", { name: "Open Dialog" });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Welcome Back" });
    await expect.element(dialog).toBeVisible();
    await expect.poll(() => dialog.element().contains(document.activeElement)).toBe(true);
    for (let press = 0; press < 5; press++) {
      await userEvent.tab();
      expect(dialog.element().contains(document.activeElement)).toBe(true);
    }

    await userEvent.keyboard("{Escape}");
    await expect.element(dialog).not.toBeInTheDocument();
    await expect.element(trigger).toHaveFocus();
  });

  it("closes from its close button", async () => {
    await render(Basic);
    await page.getByRole("button", { name: "Open Dialog" }).click();
    await page.getByRole("button", { name: "Close" }).click();
    await expect.element(page.getByRole("dialog")).not.toBeInTheDocument();
  });
});
