import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("date-input");

describe("DateInput", () => {
  it("fills its segments from the keyboard", async () => {
    await render(Basic);
    const month = page.getByRole("spinbutton", { name: "Month" });
    await month.click();
    await userEvent.keyboard("12");
    await expect.element(page.getByRole("spinbutton", { name: "Day" })).toHaveFocus();
    await userEvent.keyboard("25");
    await userEvent.keyboard("2026");
    await expect.element(month).toHaveAttribute("aria-valuenow", "12");
    await expect.element(page.getByRole("spinbutton", { name: "Day" })).toHaveAttribute("aria-valuenow", "25");
    await expect.element(page.getByRole("spinbutton", { name: "Year" })).toHaveAttribute("aria-valuenow", "2026");
  });
});
