import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("tooltip");

describe("Tooltip", () => {
  it("opens on hover and describes its trigger", async () => {
    await render(Basic);
    const trigger = page.getByRole("button", { name: "Hover Me" });
    await trigger.hover();
    await expect.element(page.getByRole("tooltip")).toHaveTextContent("I am a tooltip!");
    await expect.element(trigger).toHaveAccessibleDescription("I am a tooltip!");
    await userEvent.keyboard("{Escape}");
    await expect.element(page.getByRole("tooltip")).not.toBeInTheDocument();
  });
});
