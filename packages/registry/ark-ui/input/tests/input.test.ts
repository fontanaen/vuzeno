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

  // Input declares `update:modelValue` and never emits it.
  it.failing("supports v-model", async ({ page, mountFixture, emitted }) => {
    await mountFixture("input/vModel");
    await page.getByRole("textbox").fill("Grace");
    expect(await emitted("update:modelValue")).toContain("Grace");
  });
});
