import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("clipboard");

describe("Clipboard", () => {
  it("copies its value", async ({ page, mountExample }) => {
    await mountExample("clipboard/basic");
    // The real clipboard is shared with the other workers.
    await page.evaluate(() => {
      navigator.clipboard.writeText = async (text) => {
        document.title = text;
      };
    });
    await expect(page.getByRole("textbox")).toHaveValue("https://ark-ui.com");
    await page.getByRole("button", { name: "Copy to clipboard" }).first().click();
    await expect(page).toHaveTitle("https://ark-ui.com");
  });
});
