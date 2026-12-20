import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("splitter");

describe("Splitter", () => {
  it("resizes its panels with the keyboard", async ({ page, mountExample, press }) => {
    await mountExample("splitter/basic");
    const handle = page.getByRole("separator", { name: "Resize" });
    const size = async () => Number(await handle.getAttribute("aria-valuenow"));
    const before = await size();
    await handle.focus();
    await press("ArrowLeft");
    await expect.poll(size).toBeLessThan(before);
  });
});
