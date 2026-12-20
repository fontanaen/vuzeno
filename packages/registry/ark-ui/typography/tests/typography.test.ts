import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("typography");

describe("Typography", () => {
  it("renders semantic elements", async ({ page, mountExample }) => {
    await mountExample("typography/basic");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Taxing Laughter/);
    await expect(page.getByRole("heading", { level: 2 }).first()).toBeVisible();
    await expect(page.getByRole("list").first()).toBeVisible();
    await expect(page.getByRole("table")).toBeVisible();
  });
});
