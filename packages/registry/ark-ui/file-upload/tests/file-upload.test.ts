import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("file-upload");

describe("FileUpload", () => {
  it("lists the chosen files and removes one", async ({ page, mountExample }) => {
    await mountExample("file-upload/basic");
    await page.locator('input[type="file"]').setInputFiles(["a.txt", "b.txt"].map((name) => ({ name, mimeType: "text/plain", buffer: Buffer.from(name) })));
    await expect(page.getByText("a.txt")).toBeVisible();
    await page.getByRole("button", { name: /delete file a.txt/i }).click();
    await expect(page.getByText("a.txt")).toHaveCount(0);
    await expect(page.getByText("b.txt")).toBeVisible();
  });
});
