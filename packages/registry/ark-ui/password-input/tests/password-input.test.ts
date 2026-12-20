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

  // Input binds `value: undefined`, which Vue applies again on each render and so empties the field.
  it.fails("keeps the password when it is revealed", async () => {
    await render(Basic);
    const input = page.getByPlaceholder("Enter your password");
    await input.fill("secret");
    await page.getByRole("button").click();
    await expect.element(input).toHaveAttribute("type", "text");
    expect((input.element() as HTMLInputElement).value).toBe("secret");
  });
});
