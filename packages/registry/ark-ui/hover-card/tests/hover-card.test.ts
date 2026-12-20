import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("hover-card");

describe("HoverCard", () => {
  it("opens while the trigger is hovered", async () => {
    await render(Basic);
    const card = page.getByText(/Design Engineer at Acme Inc/);
    await expect.element(card).not.toBeVisible();
    await page.getByRole("link", { name: "@sarah_chen" }).hover();
    await expect.element(card).toBeVisible();
    await userEvent.unhover(page.getByRole("link", { name: "@sarah_chen" }));
    await expect.element(card).not.toBeVisible();
  });
});
