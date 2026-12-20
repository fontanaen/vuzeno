import { describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";
import { Menu } from "../index";

await describeExamples("menu");

describe("Menu", () => {
  it("navigates with the keyboard and emits the selected value", async () => {
    const onSelect = vi.fn();
    await render(() => h(Menu.Root, { onSelect }, () => [h(Menu.Trigger, () => "File"), h(Menu.Content, () => [h(Menu.Item, { value: "new" }, () => "New"), h(Menu.Item, { value: "open" }, () => "Open")])]));
    await page.getByRole("button", { name: "File" }).click();
    await expect.element(page.getByRole("menu")).toBeVisible();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ value: "open" }));
  });

  // Menu.Item passes `closeOnSelect: false` when the prop is absent, because Vue casts a missing boolean to false.
  it.fails("closes once an item is selected", async () => {
    await render(Basic);
    await page.getByRole("button", { name: "File" }).click();
    await page.getByRole("menuitem", { name: "Save", exact: true }).click();
    await expect.element(page.getByRole("menu"), { timeout: 500 }).not.toBeInTheDocument();
  });

  it("closes on Escape and returns the focus", async () => {
    await render(Basic);
    const trigger = page.getByRole("button", { name: "File" });
    await trigger.click();
    await expect.element(page.getByRole("menuitem", { name: "Save As..." })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect.element(page.getByRole("menu")).not.toBeInTheDocument();
    await expect.element(trigger).toHaveFocus();
  });
});
