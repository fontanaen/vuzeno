import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("textarea");

describe("Textarea", () => {
  it("updates its model on change, when it loses the focus", async ({ page, mountFixture, press, type }) => {
    await mountFixture("textarea/vModel");
    const textarea = page.getByRole("textbox");
    await expect(textarea).toHaveValue("One");
    await textarea.click();
    await type(" two");
    await press("Tab");
    await expect(page.getByRole("status")).toContainText("two");
  });
});
