import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("progress-circular");

describe("ProgressCircular", () => {
  it("exposes its value", async () => {
    await render(Basic);
    await expect.element(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "42");
    await expect.element(page.getByText("42%")).toBeVisible();
  });
});
