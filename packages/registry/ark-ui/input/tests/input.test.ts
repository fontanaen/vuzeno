import { describe, expect, it, vi } from "vitest";
import { page } from "vitest/browser";
import { h, ref } from "vue";
import { describeExamples } from "../../../tests/examples";
import { nextFrames, render } from "../../../tests/render";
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

  it("supports v-model", async () => {
    const name = ref<string | number | undefined>("Ada");
    await render(() => h(Input, { modelValue: name.value, "onUpdate:modelValue": (value?: string | number) => (name.value = value) }));
    const input = page.getByRole("textbox");
    await input.fill("Grace");
    expect(name.value).toBe("Grace");
    name.value = undefined;
    await expect.element(input).toHaveValue("");
  });

  it("keeps the typed text when it renders again without v-model", async () => {
    const size = ref<"sm" | "lg">("sm");
    await render(() => h(Input, { defaultValue: "Ada", size: size.value }));
    const input = page.getByRole("textbox");
    await expect.element(input).toHaveValue("Ada");
    await input.fill("Grace");
    size.value = "lg";
    await nextFrames();
    await expect.element(input).toHaveValue("Grace");
  });

  it("emits the text an input listener has rewritten", async () => {
    const onUpdate = vi.fn();
    const onInput = (event: Event) => {
      const input = event.target as HTMLInputElement;
      input.value = input.value.replace(/\D/g, "");
    };
    await render(() => h(Input, { modelValue: "12", "onUpdate:modelValue": onUpdate, onInput }));
    await page.getByRole("textbox").fill("12a3");
    expect(onUpdate).toHaveBeenCalledWith("123");
  });
});
