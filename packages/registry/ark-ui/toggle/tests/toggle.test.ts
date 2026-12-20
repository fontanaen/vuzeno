import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("toggle");

describe("Toggle", () => {
  it("toggles its pressed state", async ({ page, mountExample }) => {
    await mountExample("toggle/basic");
    const toggle = page.getByRole("button");
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
  });
});
