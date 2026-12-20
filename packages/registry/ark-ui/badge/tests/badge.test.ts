import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { Badge } from "../index";

await describeExamples("badge");

describe("Badge", () => {
  it("applies the variant and merges the class", async () => {
    await render(() => [h(Badge, () => "Default"), h(Badge, { variant: "destructive", class: "px-10" }, () => "Error")]);
    const badge = page.getByText("Error");
    await expect.element(badge).toHaveClass("px-10");
    expect(badge.element().className).not.toBe(page.getByText("Default").element().className);
  });
});
