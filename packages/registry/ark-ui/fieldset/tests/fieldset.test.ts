import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("fieldset");

describe("Fieldset", () => {
  it("names the group and disables its fields", async ({ page, mountFixture }) => {
    await mountFixture("fieldset/disabled");
    await expect(page.getByRole("group", { name: "Contact" })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Name" })).toBeDisabled();
  });
});
