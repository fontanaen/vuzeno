import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("toc");

describe("Toc", () => {
  it("highlights the section in view", async ({ page, mountExample }) => {
    await mountExample("toc/basic");
    const link = (name: string) => page.getByRole("navigation").getByRole("link", { name, exact: true });
    await expect(link("Item 1")).toHaveAttribute("data-active");
    await page.locator("#rounded-2-2").evaluate((section) => section.scrollIntoView({ block: "start" }));
    await expect(link("Item 2.2")).toHaveAttribute("data-active");
    await expect(link("Item 1")).not.toHaveAttribute("data-active");
  });
});
