import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("hover-card");

describe("HoverCard", () => {
  it("opens while the trigger is hovered", async ({ page, mountExample }) => {
    await mountExample("hover-card/basic");
    const card = page.getByText(/Design Engineer at Acme Inc/);
    await expect(card).not.toBeVisible();
    await page.getByRole("link", { name: "@sarah_chen" }).hover();
    await expect(card).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(card).not.toBeVisible();
  });
});
