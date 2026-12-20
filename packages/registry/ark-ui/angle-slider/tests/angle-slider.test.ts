import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("angle-slider");

describe("AngleSlider", () => {
  it("changes the angle with the keyboard", async () => {
    await render(Basic);
    const slider = page.getByRole("slider");
    (slider.element() as HTMLElement).focus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    await expect.element(slider).toHaveAttribute("aria-valuenow", "2");
  });
});
