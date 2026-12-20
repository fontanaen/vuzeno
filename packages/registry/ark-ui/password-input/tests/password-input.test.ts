import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("password-input");

describe("PasswordInput", () => {
  it("reveals and hides the password", async ({ page, mountExample }) => {
    await mountExample("password-input/basic");
    const input = page.getByPlaceholder("Enter your password");
    await expect(input).toHaveAttribute("type", "password");
    await page.getByRole("button").click();
    await expect(input).toHaveAttribute("type", "text");
    await page.getByRole("button").click();
    await expect(input).toHaveAttribute("type", "password");
  });

  it("keeps the password when it is revealed and hidden", async ({ page, mountExample }) => {
    await mountExample("password-input/basic");
    const input = page.getByPlaceholder("Enter your password");
    await input.fill("secret");
    await page.getByRole("button").click();
    await expect(input).toHaveAttribute("type", "text");
    await expect(input).toHaveValue("secret");
    await page.getByRole("button").click();
    await expect(input).toHaveAttribute("type", "password");
    await expect(input).toHaveValue("secret");
  });
});
