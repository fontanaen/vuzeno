import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("button");

describe("Button", () => {
  it("emits click, and not when disabled", async ({ page, mountFixture, emitted }) => {
    await mountFixture("button/canBeDisabled");
    await page.getByRole("button", { name: "Save" }).click();
    expect(await emitted("click")).toHaveLength(1);

    await page.getByRole("button", { name: "Disable" }).click();
    await expect(page.getByRole("button", { name: "Save" })).toBeDisabled();
    await page.getByRole("button", { name: "Save" }).evaluate((button: HTMLButtonElement) => button.click());
    expect(await emitted("click")).toHaveLength(1);
  });

  it("lets a class override the variant", async ({ page, mountFixture }) => {
    await mountFixture("button/withClass");
    const button = page.getByRole("button", { name: "Save" });
    await expect(button).toContainClass("h-20");
    await expect(button).not.toContainClass("h-10");
  });

  it("renders its child with as-child", async ({ page, mountFixture }) => {
    await mountFixture("button/asChild");
    await expect(page.getByRole("link", { name: "Docs" })).toHaveAttribute("data-slot", "button");
    await expect(page.getByRole("button")).toHaveCount(0);
  });
});
