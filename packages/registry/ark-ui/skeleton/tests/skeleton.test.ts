import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { Skeleton } from "../index";

await describeExamples("skeleton");

describe("Skeleton", () => {
  it("merges the class", async () => {
    await render(() => h(Skeleton, { class: "size-12" }));
    await expect.element(page.getBySlot("skeleton")).toHaveClass("size-12");
    expect(page.getBySlot("skeleton").element().getBoundingClientRect().width).toBe(48);
  });
});
