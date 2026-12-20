import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("popover");

describe("Popover", () => {
  it("opens next to its trigger and closes on an outside click", async () => {
    await render(Basic);
    const trigger = page.getByRole("button", { name: "Click Me" });
    await trigger.click();
    const popover = page.getByRole("dialog", { name: "Favorite Frameworks" });
    await expect.element(popover).toBeVisible();
    expect(popover.element().getBoundingClientRect().top).toBeGreaterThanOrEqual(trigger.element().getBoundingClientRect().bottom);

    await userEvent.click(document.body, { position: { x: 1000, y: 5 }, force: true });
    await expect.element(popover).not.toBeInTheDocument();
  });
});
