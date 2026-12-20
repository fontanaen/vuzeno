import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("field");

describe("Field", () => {
  it("labels and describes its input", async ({ page, mountExample }) => {
    await mountExample("field/basic");
    const input = page.getByRole("textbox", { name: "Label" });
    await expect(input).toHaveAccessibleDescription("Some additional Info");
    await expect(page.getByText("Error Info")).toHaveCount(0);
  });

  it("shows its error when invalid", async ({ page, mountFixture }) => {
    await mountFixture("field/invalid");
    await expect(page.getByRole("textbox", { name: "Email" })).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText("Required")).toBeVisible();
  });
});
