import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("alert");

describe("Alert", () => {
  it("renders its parts and merges the class", async () => {
    await render(Basic);
    await expect.element(page.getByText("Heads up!")).toBeVisible();
    await expect.element(page.getByText(/You can add components/)).toBeVisible();
    await expect.element(page.getByRole("alert")).toHaveClass("max-w-xl");
  });
});
