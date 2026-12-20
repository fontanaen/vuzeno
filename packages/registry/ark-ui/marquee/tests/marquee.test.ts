import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("marquee");

describe("Marquee", () => {
  it("hides the duplicated content from assistive technology", async ({ page, mountExample }) => {
    await mountExample("marquee/basic");
    const hidden = await page.getByText("Banana").evaluateAll((copies) => copies.map((copy) => copy.closest("[aria-hidden='true']") !== null));
    expect(hidden.length).toBeGreaterThan(1);
    expect(hidden.filter((isHidden) => !isHidden)).toHaveLength(1);
  });
});
