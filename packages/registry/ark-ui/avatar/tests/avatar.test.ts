import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("avatar");

describe("Avatar", () => {
  it("shows the image once it has loaded", async ({ page, mountExample }) => {
    await mountExample("avatar/basic");
    await expect(page.getByRole("img")).toBeVisible();
    await expect(page.getByText("CN")).not.toBeVisible();
  });

  it("shows the fallback without an image", async ({ page, mountFixture }) => {
    await mountFixture("avatar/withoutImage");
    await expect(page.getByText("ZN")).toBeVisible();
  });
});
