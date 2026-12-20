import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { type Component, h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";
import { Field } from "../index";

await describeExamples("field");

describe("Field", () => {
  it("labels and describes its input", async () => {
    await render(Basic);
    const input = page.getByRole("textbox", { name: "Label" });
    await expect.element(input).toHaveAccessibleDescription("Some additional Info");
    await expect.element(page.getByText("Error Info")).not.toBeInTheDocument();
  });

  it("shows its error when invalid", async () => {
    await render(() => h(Field.Root, { invalid: true }, () => [h(Field.Label, () => "Email"), h(Field.Input as Component), h(Field.ErrorText, () => "Required")]));
    await expect.element(page.getByRole("textbox", { name: "Email" })).toHaveAttribute("aria-invalid", "true");
    await expect.element(page.getByText("Required")).toBeVisible();
  });
});
