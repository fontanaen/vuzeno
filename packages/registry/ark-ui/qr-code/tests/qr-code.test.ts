import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("qr-code");

describe("QrCode", () => {
  it("draws a different pattern for another value", async ({ page, mountFixture }) => {
    await mountFixture("qr-code/canChange");
    const pattern = page.locator("svg path");
    const first = await pattern.getAttribute("d");
    expect(first).toBeTruthy();
    await page.getByRole("button", { name: "Change" }).click();
    await expect(pattern).not.toHaveAttribute("d", first!);
  });
});
