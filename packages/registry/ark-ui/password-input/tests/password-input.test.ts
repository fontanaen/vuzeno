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

  // Input binds `value: undefined`, which Vue applies again on each render and so empties the field.
  it.failing("keeps the password when it is revealed", async ({ page, mountExample }) => {
    await mountExample("password-input/basic");
    const input = page.getByPlaceholder("Enter your password");
    await input.fill("secret");
    await page.getByRole("button").click();
    await expect(input).toHaveAttribute("type", "text");
    expect(await input.inputValue()).toBe("secret");
  });
});
