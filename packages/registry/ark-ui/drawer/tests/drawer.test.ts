import type { Page } from "flashwright";
import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("drawer");

/** Opens the drawer, waits for the end of its slide animation, then drags its text down. */
async function openAndDrag(page: Page) {
  await page.getByRole("button", { name: "Open" }).first().click();
  const drawer = page.getByRole("dialog", { name: "Drawer Title" });
  await expect(drawer).toBeVisible();
  await drawer.evaluate((element) => Promise.all(element.getAnimations().map((animation) => animation.finished)).then(() => undefined));
  const { x, y } = (await drawer.getByText("This is the content").boundingBox())!;
  await page.mouse.move(x + 10, y + 10);
  await page.mouse.down();
  await page.mouse.move(x + 10, y + 400, { steps: 10 });
  await page.mouse.up();
  return drawer;
}

describe("Drawer", () => {
  it("opens, and closes on Escape", async ({ page, mountExample, press }) => {
    await mountExample("drawer/basic");
    await page.getByRole("button", { name: "Open" }).first().click();
    const drawer = page.getByRole("dialog", { name: "Drawer Title" });
    await expect(drawer).toBeVisible();
    await press("Escape");
    await expect(drawer).toHaveCount(0);
  });

  it("closes when its content is dragged down", async ({ page, mountExample }) => {
    await mountExample("drawer/basic");
    await expect(await openAndDrag(page)).toHaveCount(0);
  });

  it("ignores a drag of its content when draggable is false", async ({ page, mountExample }) => {
    await mountExample("drawer/non-draggable");
    const drawer = await openAndDrag(page);
    await page.evaluate(() => window.testPage.nextFrames());
    await expect(drawer).toHaveAttribute("data-state", "open");
  });
});
