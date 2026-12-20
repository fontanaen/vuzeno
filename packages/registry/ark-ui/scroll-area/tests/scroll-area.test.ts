import { describe, describeExamples, expect, it, slot } from "../../../tests/component";

await describeExamples("scroll-area");

describe("ScrollArea", () => {
  it("scrolls its viewport", async ({ page, mountFixture }) => {
    await mountFixture("scroll-area/tallContent");
    const viewport = page.locator(slot("scroll-area-viewport"));
    await expect(viewport).toBeVisible();
    await viewport.hover();
    await page.mouse.wheel(0, 200);
    await expect.poll(() => viewport.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  });
});
