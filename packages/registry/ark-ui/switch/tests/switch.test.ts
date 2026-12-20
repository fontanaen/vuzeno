import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("switch");

describe("Switch", () => {
  it("toggles from its label and the keyboard", async () => {
    await render(Basic);
    const toggle = page.getByRole("checkbox", { name: "Label" });
    await page.getByText("Label").click();
    await expect.element(toggle).toBeChecked();
    await userEvent.keyboard(" ");
    await expect.element(toggle).not.toBeChecked();
  });
});
