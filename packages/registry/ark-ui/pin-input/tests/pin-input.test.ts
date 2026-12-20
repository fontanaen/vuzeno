import { describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { type Component, h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { PinInput } from "../index";

await describeExamples("pin-input");

describe("PinInput", () => {
  it("moves to the next input and completes", async () => {
    const onValueComplete = vi.fn();
    await render(() => h(PinInput.Root, { onValueComplete }, () => h(PinInput.Control, () => [0, 1, 2].map((index) => h(PinInput.Input as Component, { index })))));
    const inputs = page.getByRole("textbox");
    await inputs.nth(0).click();
    await userEvent.keyboard("12");
    await expect.element(inputs.nth(2)).toHaveFocus();
    await userEvent.keyboard("3");
    await expect.poll(() => onValueComplete.mock.lastCall?.[0].valueAsString).toBe("123");
  });
});
