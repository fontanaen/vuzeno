import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { h, ref } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";
import { Checkbox } from "../index";

await describeExamples("checkbox");

describe("Checkbox", () => {
  it("toggles from its label", async () => {
    await render(Basic);
    const checkbox = page.getByRole("checkbox", { name: "Checkbox" });
    await expect.element(checkbox).not.toBeChecked();
    await page.getByText("Checkbox").click();
    await expect.element(checkbox).toBeChecked();
  });

  it("supports v-model", async () => {
    const checked = ref<boolean | "indeterminate">(false);
    await render(() => h(Checkbox.Root, { checked: checked.value, "onUpdate:checked": (value: boolean | "indeterminate") => (checked.value = value) }, () => h(Checkbox.Label, () => "Terms")));
    await page.getByText("Terms").click();
    expect(checked.value).toBe(true);
    checked.value = false;
    await expect.element(page.getByRole("checkbox")).not.toBeChecked();
  });
});
