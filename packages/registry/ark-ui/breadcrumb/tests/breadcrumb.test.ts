import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("breadcrumb");

describe("Breadcrumb", () => {
  it("marks the current page inside a navigation landmark", async () => {
    await render(Basic);
    const navigation = page.getByRole("navigation", { name: "breadcrumb" });
    await expect.element(navigation.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    await expect.element(navigation.getByText("Breadcrumb", { exact: true })).toHaveAttribute("aria-current", "page");
  });
});
