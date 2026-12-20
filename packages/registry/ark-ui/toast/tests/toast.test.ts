import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("toast");

describe("Toast", () => {
  it("shows a toast and dismisses it", async () => {
    await render(Basic);
    await page.getByRole("button", { name: "Schedule meeting" }).click();
    await expect.element(page.getByText("Scheduled for tomorrow")).toBeVisible();
    await page.getByRole("button", { name: "Dismiss notification" }).click();
    await expect.element(page.getByText("Scheduled for tomorrow")).not.toBeInTheDocument();
  });
});
