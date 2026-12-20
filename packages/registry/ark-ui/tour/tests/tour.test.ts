import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("tour");

describe("Tour", () => {
  it("walks through its steps", async () => {
    await render(Basic);
    await page.getByRole("button", { name: "Start Tour" }).click();
    await expect.element(page.getByText("Welcome to the App!")).toBeVisible();
    await page.getByRole("dialog").getByRole("button", { name: "Start Tour" }).click();
    await expect.element(page.getByText("Upload Files")).toBeVisible();
    await page.getByRole("button", { name: "Next" }).click();
    await expect.element(page.getByText("Save Changes")).toBeVisible();
    await page.getByRole("button", { name: "Back" }).click();
    await expect.element(page.getByText("Upload Files")).toBeVisible();
  });
});
