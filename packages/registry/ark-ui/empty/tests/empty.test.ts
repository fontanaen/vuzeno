import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("empty");

describe("Empty", () => {
  it("renders its parts", async ({ page, mountExample }) => {
    await mountExample("empty/basic");
    await expect(page.getByText("No Projects Yet")).toBeVisible();
    await expect(page.getByRole("button", { name: "Create Project" })).toBeVisible();
  });
});
