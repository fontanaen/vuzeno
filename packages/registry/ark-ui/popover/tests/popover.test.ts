import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("popover");

describe("Popover", () => {
  it("opens next to its trigger and closes on an outside click", async ({ page, mountExample }) => {
    await mountExample("popover/basic");
    const trigger = page.getByRole("button", { name: "Click Me" });
    await trigger.click();
    const popover = page.getByRole("dialog", { name: "Favorite Frameworks" });
    await expect(popover).toBeVisible();
    const triggerBox = (await trigger.boundingBox())!;
    await expect.poll(async () => (await popover.boundingBox())!.y).toBeGreaterThanOrEqual(triggerBox.y + triggerBox.height);

    await page.mouse.click(1000, 5);
    await expect(popover).toHaveCount(0);
  });
});
