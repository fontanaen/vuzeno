import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("action-sheet");

describe("ActionSheet", () => {
  it("opens from its trigger and closes with Cancel", async () => {
    await render(Basic);
    await page.getByRole("button", { name: "Open with trigger" }).click();
    await expect.element(page.getByRole("dialog")).toBeVisible();

    await page.getByRole("button", { name: "Cancel" }).click();
    await expect.element(page.getByRole("dialog")).not.toBeInTheDocument();
  });

  it("resolves show() with the selected option", async () => {
    await render(Basic);
    await page.getByRole("button", { name: "Open with Provider" }).click();
    await page.getByText("Option 2").click();
    await expect.element(page.getByText("Option selected")).toBeVisible();
    await expect.element(page.getByText("option2")).toBeVisible();
  });

  it("resolves show() as cancelled on Escape", async () => {
    await render(Basic);
    await page.getByRole("button", { name: "Open with Provider" }).click();
    await expect.element(page.getByRole("dialog")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect.element(page.getByText("Action cancelled")).toBeVisible();
  });
});
