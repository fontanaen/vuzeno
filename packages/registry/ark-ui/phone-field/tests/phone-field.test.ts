import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { describeExamples } from "../../../tests/examples";
import { nextFrames, render } from "../../../tests/render";
import { PhoneField } from "../index";

await describeExamples("phone-field");

describe("PhoneField", () => {
  it("formats the number while typing and keeps the raw value", async () => {
    const phone = ref("");
    await render(() => h(PhoneField.Root, { modelValue: phone.value, "onUpdate:modelValue": (value?: string) => (phone.value = value ?? ""), countryCode: "FR" }, () => h(PhoneField.Input, { placeholder: "Phone" })));
    const input = page.getByPlaceholder("Phone");
    await input.click();
    await userEvent.keyboard("0612345678");
    expect(phone.value).toBe("+33612345678");
    await expect.element(input).toHaveValue("+33 6 12 34 56 78");
    await userEvent.keyboard("a");
    await nextFrames();
    await expect.element(input).toHaveValue("+33 6 12 34 56 78");
  });
});
