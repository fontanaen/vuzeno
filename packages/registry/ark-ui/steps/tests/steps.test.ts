import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("steps");

describe("Steps", () => {
  it("walks through the steps to the end", async () => {
    await render(Basic);
    const next = page.getByRole("button", { name: "Next" });
    await expect.element(page.getByText("First - Contact Info")).toBeVisible();
    await next.click();
    await expect.element(page.getByText("Second - Date & Time")).toBeVisible();
    await expect.element(page.getByText("First - Contact Info")).not.toBeVisible();
    await next.click();
    await next.click();
    await expect.element(page.getByText(/Steps Complete/)).toBeVisible();
    await expect.element(next).toBeDisabled();
  });
});
