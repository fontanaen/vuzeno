import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("password-input");

describe("PasswordInput", () => {
  it("reveals and hides the password", async () => {
    await render(Basic);
    const input = page.getByPlaceholder("Enter your password");
    await expect.element(input).toHaveAttribute("type", "password");
    await page.getByRole("button").click();
    await expect.element(input).toHaveAttribute("type", "text");
    await page.getByRole("button").click();
    await expect.element(input).toHaveAttribute("type", "password");
  });

  it("keeps the password when it is revealed and hidden", async () => {
    await render(Basic);
    const input = page.getByPlaceholder("Enter your password");
    await input.fill("secret");
    await page.getByRole("button").click();
    await expect.element(input).toHaveAttribute("type", "text");
    await expect.element(input).toHaveValue("secret");
    await page.getByRole("button").click();
    await expect.element(input).toHaveAttribute("type", "password");
    await expect.element(input).toHaveValue("secret");
  });
});
