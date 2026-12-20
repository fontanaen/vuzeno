import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("collapsible");

describe("Collapsible", () => {
  it("toggles its content", async () => {
    await render(Basic);
    const trigger = page.getByRole("button", { name: "What is Ark UI?" });
    const content = page.getByText(/Ark UI is a headless component library/);
    await expect.element(content).not.toBeVisible();
    await trigger.click();
    await expect.element(content).toBeVisible();
    await trigger.click();
    await expect.element(content).not.toBeVisible();
  });
});
