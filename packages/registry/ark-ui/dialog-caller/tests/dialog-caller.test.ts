import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";
import { DialogCaller } from "../index";

await describeExamples("dialog-caller");

describe("DialogCaller", () => {
  it("resolves the call when the user confirms", async () => {
    await render(() => [h(Basic), h(DialogCaller.Host)]);
    const row = page.getByRole("row", { name: /Design specs/ });
    await row.getByRole("button").click();
    await expect.element(page.getByRole("dialog", { name: "Delete Design specs?" })).toBeVisible();

    await page.getByRole("button", { name: "Delete" }).click();
    await expect.element(row).not.toBeInTheDocument();
    await expect.element(page.getByRole("dialog")).not.toBeInTheDocument();
  });

  it("leaves everything in place when the user cancels", async () => {
    await render(() => [h(Basic), h(DialogCaller.Host)]);
    const row = page.getByRole("row", { name: /Design specs/ });
    await row.getByRole("button").click();
    await page.getByRole("button", { name: "Cancel" }).click();
    await expect.element(page.getByRole("dialog")).not.toBeInTheDocument();
    await expect.element(row).toBeVisible();
  });
});
