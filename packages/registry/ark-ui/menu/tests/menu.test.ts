import { describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { nextFrames, render } from "../../../tests/render";
import Basic from "../examples/basic.vue";
import RadioGroup from "../examples/radio-group.vue";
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

  it("closes once an item is selected", async () => {
    await render(Basic);
    await page.getByRole("button", { name: "File" }).click();
    await page.getByRole("menuitem", { name: "Save", exact: true }).click();
    await expect.element(page.getByRole("menu"), { timeout: 500 }).not.toBeInTheDocument();
  });

  it("stays open when closeOnSelect is false", async () => {
    const onSelect = vi.fn();
    await render(() => h(Menu.Root, { onSelect }, () => [h(Menu.Trigger, () => "File"), h(Menu.Content, () => h(Menu.Item, { value: "new", closeOnSelect: false }, () => "New"))]));
    await page.getByRole("button", { name: "File" }).click();
    await page.getByRole("menuitem", { name: "New" }).click();
    expect(onSelect).toHaveBeenCalled();
    await nextFrames();
    await expect.element(page.getByRole("menu")).toBeVisible();
  });

  it("closes once a radio item is selected", async () => {
    await render(RadioGroup);
    await page.getByRole("button", { name: "Sort" }).click();
    await page.getByRole("menuitemradio", { name: "Size" }).click();
    await expect.element(page.getByRole("menu")).not.toBeInTheDocument();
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
