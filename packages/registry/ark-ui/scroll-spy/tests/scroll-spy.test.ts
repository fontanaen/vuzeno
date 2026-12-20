import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("scroll-spy");

describe("ScrollSpy", () => {
  it("follows the section in view", async ({ page, mountExample }) => {
    await mountExample("scroll-spy/basic");
    await expect(page.getByText(/Active:/)).toContainText("Active: intro");
    await page.locator("#api").evaluate((section) => section.scrollIntoView({ block: "start" }));
    await expect(page.getByText(/Active:/)).toContainText("Active: api");
  });
});
