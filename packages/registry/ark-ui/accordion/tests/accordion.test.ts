import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";
import { Accordion } from "../index";

await describeExamples("accordion");

describe("Accordion", () => {
  it("opens one item at a time", async () => {
    await render(Basic);
    const first = page.getByRole("button", { name: "What is Ark UI?" });
    const second = page.getByRole("button", { name: "How to get started?" });

    await first.click();
    await expect.element(first).toHaveAttribute("aria-expanded", "true");
    await expect.element(page.getByText(/A headless component library/)).toBeVisible();

    await second.click();
    await expect.element(second).toHaveAttribute("aria-expanded", "true");
    await expect.element(first).toHaveAttribute("aria-expanded", "false");
  });

  it("moves between triggers with the arrow keys", async () => {
    await render(Basic);
    await page.getByRole("button", { name: "What is Ark UI?" }).click();
    await userEvent.keyboard("{ArrowDown}");
    await expect.element(page.getByRole("button", { name: "How to get started?" })).toHaveFocus();
  });

  it("disables every item from the root, unless an item sets its own value", async () => {
    const item = (value: string, props = {}) => h(Accordion.Item, { value, ...props }, () => h(Accordion.ItemTrigger, () => value));
    await render(() => h(Accordion.Root, { disabled: true }, () => [item("First"), item("Second", { disabled: false })]));
    await expect.element(page.getByRole("button", { name: "First" })).toBeDisabled();
    await expect.element(page.getByRole("button", { name: "Second" })).toBeEnabled();
  });
});
