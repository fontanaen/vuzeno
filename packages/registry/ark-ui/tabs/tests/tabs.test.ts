import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("tabs");

describe("Tabs", () => {
  it("switches panels with the mouse and the keyboard", async () => {
    await render(Basic);
    await page.getByRole("tab", { name: "Password" }).click();
    await expect.element(page.getByRole("tabpanel")).toHaveTextContent("Change your password here.");
    await userEvent.keyboard("{ArrowRight}");
    await expect.element(page.getByRole("tab", { name: "Billing" })).toHaveAttribute("aria-selected", "true");
    await expect.element(page.getByRole("tabpanel")).toMatchTextContent(/Manage your billing/);
  });
});
