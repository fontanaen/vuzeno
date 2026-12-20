import { describe, describeExamples, expect, it, slot } from "../../../tests/component";

await describeExamples("carousel");

describe("Carousel", () => {
  it("goes to the next slide and back", async ({ page, mountFixture }) => {
    await mountFixture("carousel/threeSlides");
    const indicator = (name: string) => page.getByRole("button", { name, exact: true });
    await expect(indicator("One")).toHaveAttribute("data-current");
    await page.locator(slot("carousel-next-trigger")).click();
    await expect(indicator("Two")).toHaveAttribute("data-current");
    await page.locator(slot("carousel-prev-trigger")).click();
    await expect(indicator("One")).toHaveAttribute("data-current");
  });
});
