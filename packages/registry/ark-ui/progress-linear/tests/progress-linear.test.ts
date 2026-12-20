import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { ProgressLinear } from "../index";

await describeExamples("progress-linear");

describe("ProgressLinear", () => {
  it("exposes its value and fills the track", async () => {
    await render(() => h(ProgressLinear.Root, { modelValue: 25, class: "w-100" }, () => h(ProgressLinear.Track)));
    await expect.element(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "25");
    const track = page.getByRole("progressbar").element().getBoundingClientRect();
    const range = page.getByRole("progressbar").element().firstElementChild!.getBoundingClientRect();
    expect(range.width / track.width).toBeCloseTo(0.25, 1);
  });
});
