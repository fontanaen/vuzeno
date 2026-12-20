import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("kbd");

describe("Kbd", () => {
  it("renders kbd elements", async ({ page, mountExample }) => {
    await mountExample("kbd/basic");
    await expect(page.locator("kbd").getByText("Ctrl", { exact: true })).toBeVisible();
  });
});
