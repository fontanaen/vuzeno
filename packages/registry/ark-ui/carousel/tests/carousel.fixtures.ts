import { h } from "vue";
import { Carousel } from "../index";

const slides = ["One", "Two", "Three"];

export const threeSlides = () =>
  h(Carousel.Root, { slideCount: slides.length, class: "w-100" }, () => [
    h(Carousel.ItemGroup, () => slides.map((slide, index) => h(Carousel.Item, { key: slide, index }, () => slide))),
    h(Carousel.Control, () => [h(Carousel.PrevTrigger), h(Carousel.IndicatorGroup, () => slides.map((slide, index) => h(Carousel.Indicator, { key: slide, index, "aria-label": slide }))), h(Carousel.NextTrigger)]),
  ]);
