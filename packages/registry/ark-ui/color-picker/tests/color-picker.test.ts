import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";
import { ColorPicker } from "../index";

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

  it("keeps the alpha channel of a swatch unless respectAlpha is false", async () => {
    const swatch = (props: object) => h(ColorPicker.Swatch, { value: "rgba(255, 0, 0, 0.5)", ...props });
    await render(() => h(ColorPicker.Root, () => [swatch({ "data-testid": "default" }), swatch({ "data-testid": "opaque", respectAlpha: false })]));
    const color = (id: string) => (page.getByTestId(id).element() as HTMLElement).style.getPropertyValue("--color");
    expect(color("default")).toBe("rgba(255, 0, 0, 0.5)");
    expect(color("opaque")).toBe("#FF0000");
  });
});
