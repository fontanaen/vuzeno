import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("input-group");

describe("InputGroup", () => {
  it("focuses the input when an addon is clicked", async ({ page, mountExample }) => {
    await mountExample("input-group/basic");
    await page.getByText("12 results").click();
    await expect(page.getByRole("textbox")).toBeFocused();
  });
});
