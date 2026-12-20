import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("breadcrumb");

describe("Breadcrumb", () => {
  it("marks the current page inside a navigation landmark", async ({ page, mountExample }) => {
    await mountExample("breadcrumb/basic");
    const navigation = page.getByRole("navigation", { name: "breadcrumb" });
    await expect(navigation.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    await expect(navigation.getByText("Breadcrumb", { exact: true })).toHaveAttribute("aria-current", "page");
  });
});
