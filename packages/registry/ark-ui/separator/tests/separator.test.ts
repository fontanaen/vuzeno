import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { Separator } from "../index";

await describeExamples("separator");

describe("Separator", () => {
  it("follows its orientation", async () => {
    await render(() => h("div", { class: "flex h-40 w-40" }, h(Separator, { orientation: "vertical" })));
    const separator = page.getBySlot("separator");
    await expect.element(separator).toHaveAttribute("data-orientation", "vertical");
    const { width, height } = separator.element().getBoundingClientRect();
    expect([width, height]).toEqual([1, 160]);
  });
});
