import { describe, expect, it, vi } from "vitest";
import { page } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { Input } from "../index";

await describeExamples("input");

describe("Input", () => {
  it("shows its value, emits input and merges the class", async () => {
    const onInput = vi.fn();
    await render(() => h(Input, { modelValue: "Ada", onInput, class: "h-20" }));
    const input = page.getByRole("textbox");
    await expect.element(input).toHaveValue("Ada");
    await expect.element(input).toHaveClass("h-20");
    await input.fill("Grace");
    expect(onInput).toHaveBeenCalled();
  });

  // Input declares `update:modelValue` and never emits it.
  it.fails("supports v-model", async () => {
    const onUpdate = vi.fn();
    await render(() => h(Input, { modelValue: "Ada", "onUpdate:modelValue": onUpdate }));
    await page.getByRole("textbox").fill("Grace");
    expect(onUpdate).toHaveBeenCalledWith("Grace");
  });
});
