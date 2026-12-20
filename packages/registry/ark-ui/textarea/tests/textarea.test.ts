import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { Textarea } from "../index";

await describeExamples("textarea");

describe("Textarea", () => {
  it("updates its model on change, when it loses the focus", async () => {
    const value = ref<string | number>("One");
    await render(() => h(Textarea, { modelValue: value.value, "onUpdate:modelValue": (next?: string | number) => (value.value = next ?? "") }));
    const textarea = page.getByRole("textbox");
    await expect.element(textarea).toHaveValue("One");
    await textarea.click();
    await userEvent.keyboard(" two");
    await userEvent.tab();
    expect(value.value).toContain("two");
  });
});
