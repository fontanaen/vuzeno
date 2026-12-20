import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("color-picker");

describe("ColorPicker", () => {
  it("opens, and follows the hex input", async () => {
    await render(Basic);
    const hex = page.getByRole("textbox").first();
    await expect.element(hex).toHaveValue("#EB5E41");

    await hex.fill("#00ff00");
    await userEvent.keyboard("{Enter}");
    await page.getBySlot("color-picker-trigger").click();
    await expect.element(page.getByRole("slider", { name: "hue" })).toHaveAttribute("aria-valuenow", "120");
  });
});
