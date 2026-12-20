import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("tour");

describe("Tour", () => {
  it("walks through its steps", async ({ page, mountExample }) => {
    await mountExample("tour/basic");
    await page.getByRole("button", { name: "Start Tour" }).click();
    await expect(page.getByText("Welcome to the App!")).toBeVisible();
    await page.getByRole("dialog").getByRole("button", { name: "Start Tour" }).click();
    await expect(page.getByText("Upload Files")).toBeVisible();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText("Save Changes")).toBeVisible();
    await page.getByRole("button", { name: "Back" }).click();
    await expect(page.getByText("Upload Files")).toBeVisible();
  });
});
