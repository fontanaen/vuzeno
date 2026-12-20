import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("timer");

describe("Timer", () => {
  it("starts, pauses and resumes", async () => {
    await render(Basic);
    await expect.element(page.getByRole("button", { name: "Pause" })).not.toBeInTheDocument();
    await page.getByRole("button", { name: "Play" }).click();
    await page.getByRole("button", { name: "Pause" }).click();
    await expect.element(page.getByRole("button", { name: "Resume" })).toBeVisible();
  });
});
