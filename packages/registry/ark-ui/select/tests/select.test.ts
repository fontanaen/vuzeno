import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("select");

describe("Select", () => {
  it("selects an option and shows it in the trigger", async () => {
    await render(Basic);
    const trigger = page.getByRole("combobox", { name: "Framework" });
    await trigger.click();
    await page.getByRole("option", { name: "Vue" }).click();
    await expect.element(trigger).toHaveTextContent("Vue");
    await expect.element(page.getByRole("listbox")).not.toBeInTheDocument();
  });

  it("selects with the keyboard", async () => {
    await render(Basic);
    const trigger = page.getByRole("combobox", { name: "Framework" });
    (trigger.element() as HTMLElement).focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect.element(page.getByRole("listbox")).toBeVisible();
    await userEvent.keyboard("so{Enter}");
    await expect.element(trigger).toHaveTextContent("Solid");
  });
});
