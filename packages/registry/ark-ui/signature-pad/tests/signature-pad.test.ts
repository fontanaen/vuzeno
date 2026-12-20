import { describe, describeExamples, expect, it, slot } from "../../../tests/component";

await describeExamples("signature-pad");

describe("SignaturePad", () => {
  it("draws a stroke and clears it", async ({ page, mountExample }) => {
    await mountExample("signature-pad/basic");
    const paths = page.locator('[data-part="segment"] path');
    const { x, y } = (await page.locator(slot("signature-pad-control")).boundingBox())!;
    await page.mouse.move(x + 20, y + 20);
    await page.mouse.down();
    await page.mouse.move(x + 120, y + 60, { steps: 10 });
    await page.mouse.up();
    await expect(paths).toHaveCount(1);
    await page.getByRole("button", { name: /clear/i }).click();
    await expect(paths).toHaveCount(0);
  });
});
