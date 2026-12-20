import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("card");

describe("Card", () => {
  it("renders its parts and merges the class", async ({ page, mountExample }) => {
    await mountExample("card/basic");
    await expect(page.getByText("Marketing-site")).toBeVisible();
    await expect(page.getByText("Production environment")).toBeVisible();
    await expect(page.getByRole("button", { name: "Redeploy" })).toBeVisible();
    await expect(page.locator(".w-\\[350px\\]").getByText("Marketing-site")).toBeVisible();
  });
});
