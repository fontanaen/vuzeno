import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { type Component, h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { Field } from "../../field";
import { Fieldset } from "../index";

await describeExamples("fieldset");

describe("Fieldset", () => {
  it("names the group and disables its fields", async () => {
    await render(() => h(Fieldset.Root, { disabled: true }, () => [h(Fieldset.Legend, () => "Contact"), h(Field.Root, () => [h(Field.Label, () => "Name"), h(Field.Input as Component)])]));
    await expect.element(page.getByRole("group", { name: "Contact" })).toBeVisible();
    await expect.element(page.getByRole("textbox", { name: "Name" })).toBeDisabled();
  });
});
