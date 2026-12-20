import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { Carousel } from "../index";

await describeExamples("carousel");

describe("Carousel", () => {
  it("goes to the next slide and back", async () => {
    const slides = ["One", "Two", "Three"];
    await render(() =>
      h(Carousel.Root, { slideCount: slides.length, class: "w-100" }, () => [
        h(Carousel.ItemGroup, () => slides.map((slide, index) => h(Carousel.Item, { key: slide, index }, () => slide))),
        h(Carousel.Control, () => [h(Carousel.PrevTrigger), h(Carousel.IndicatorGroup, () => slides.map((slide, index) => h(Carousel.Indicator, { key: slide, index, "aria-label": slide }))), h(Carousel.NextTrigger)]),
      ]),
    );
    const indicator = (name: string) => page.getByRole("button", { name, exact: true });
    await expect.element(indicator("One")).toHaveAttribute("data-current");
    await page.getBySlot("carousel-next-trigger").click();
    await expect.element(indicator("Two")).toHaveAttribute("data-current");
    await page.getBySlot("carousel-prev-trigger").click();
    await expect.element(indicator("One")).toHaveAttribute("data-current");
  });
});
