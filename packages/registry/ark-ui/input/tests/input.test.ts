import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("input");

describe("Input", () => {
  it("shows its value, emits input and merges the class", async ({ page, mountFixture, emitted }) => {
    await mountFixture("input/withValue");
    const input = page.getByRole("textbox");
    await expect(input).toHaveValue("Ada");
    await expect(input).toContainClass("h-20");
    await input.fill("Grace");
    expect(await emitted("input")).not.toHaveLength(0);
  });

  it("supports v-model", async ({ page, mountFixture, emitted }) => {
    await mountFixture("input/vModel");
    await page.getByRole("textbox").fill("Grace");
    expect(await emitted("update:modelValue")).toContain("Grace");
  });

  it("follows the model when it is cleared", async ({ page, mountFixture }) => {
    await mountFixture("input/clearable");
    const input = page.getByRole("textbox");
    await input.fill("Grace");
    await expect(page.getByRole("status")).toHaveText("Grace");
    await page.getByRole("button", { name: "Clear" }).click();
    await expect(input).toHaveValue("");
  });

  it("keeps the typed text when it renders again without v-model", async ({ page, mountFixture }) => {
    await mountFixture("input/uncontrolled");
    const input = page.getByRole("textbox");
    await expect(input).toHaveValue("Ada");
    await input.fill("Grace");
    await page.getByRole("button", { name: "Enlarge" }).click();
    await expect(input).toHaveAttribute("data-size", "lg");
    await expect(input).toHaveValue("Grace");
  });

  it("emits the text that an input listener has rewritten", async ({ page, mountFixture, emitted }) => {
    await mountFixture("input/digits");
    await page.getByRole("textbox").fill("12a3");
    expect(await emitted("update:modelValue")).toEqual(["123"]);
  });
});
