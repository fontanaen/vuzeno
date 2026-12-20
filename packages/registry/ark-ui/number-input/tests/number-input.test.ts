import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("number-input");

describe("NumberInput", () => {
  it("steps with its buttons and the keyboard", async () => {
    await render(Basic);
    const input = page.getByRole("spinbutton", { name: "Label" });
    await input.fill("5");
    await page.getByRole("button", { name: "increment value" }).click();
    await expect.element(input).toHaveValue("6");
    await page.getByRole("button", { name: "decrease value" }).click();
    await expect.element(input).toHaveValue("5");
    await input.click();
    await userEvent.keyboard("{ArrowUp}");
    await expect.element(input).toHaveValue("6");
  });
});
