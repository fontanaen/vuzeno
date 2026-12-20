import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("radio-group");

describe("RadioGroup", () => {
  it("selects one item at a time", async () => {
    await render(Basic);
    await expect.element(page.getByRole("radio", { name: "React" })).toBeChecked();
    await page.getByText("Solid").click();
    await expect.element(page.getByRole("radio", { name: "Solid" })).toBeChecked();
    await expect.element(page.getByRole("radio", { name: "React" })).not.toBeChecked();
    await userEvent.keyboard("{ArrowDown}");
    await expect.element(page.getByRole("radio", { name: "Vue" })).toBeChecked();
  });
});
