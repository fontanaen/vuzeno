import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("slider");

describe("Slider", () => {
  it("changes its value with the keyboard", async () => {
    await render(Basic);
    const thumb = page.getByRole("slider");
    await expect.element(thumb).toHaveAttribute("aria-valuenow", "40");
    (thumb.element() as HTMLElement).focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect.element(thumb).toHaveAttribute("aria-valuenow", "41");
    await userEvent.keyboard("{End}");
    await expect.element(thumb).toHaveAttribute("aria-valuenow", "100");
  });
});
