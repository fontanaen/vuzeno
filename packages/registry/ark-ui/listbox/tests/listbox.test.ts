import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("listbox");

describe("Listbox", () => {
  it("selects with the mouse and the keyboard", async () => {
    await render(Basic);
    const canada = page.getByRole("option", { name: "Canada" });
    await canada.click();
    await expect.element(canada).toHaveAttribute("aria-selected", "true");

    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect.element(page.getByRole("option", { name: "Australia" })).toHaveAttribute("aria-selected", "true");
    await expect.element(canada).toHaveAttribute("aria-selected", "false");
  });
});
