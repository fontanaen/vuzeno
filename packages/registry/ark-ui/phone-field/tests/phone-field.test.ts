import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("phone-field");

describe("PhoneField", () => {
  it("formats the number while typing and keeps the raw value", async ({ page, mountFixture, type }) => {
    await mountFixture("phone-field/vModel");
    const input = page.getByPlaceholder("Phone");
    await input.click();
    await type("0612345678");
    await expect(page.getByRole("status")).toHaveText("+33612345678");
    await expect(input).toHaveValue("+33 6 12 34 56 78");
    await type("a");
    await page.evaluate(() => window.testPage.nextFrames());
    await expect(input).toHaveValue("+33 6 12 34 56 78");
  });
});
