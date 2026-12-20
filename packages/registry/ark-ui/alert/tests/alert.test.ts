import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("alert");

describe("Alert", () => {
  it("renders its parts and merges the class", async ({ page, mountExample }) => {
    await mountExample("alert/basic");
    await expect(page.getByText("Heads up!")).toBeVisible();
    await expect(page.getByText(/You can add components/)).toBeVisible();
    await expect(page.getByRole("alert")).toContainClass("max-w-xl");
  });
});
