import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { ScrollArea } from "../index";

await describeExamples("scroll-area");

describe("ScrollArea", () => {
  it("scrolls its viewport", async () => {
    await render(() => h(ScrollArea.Root, { class: "h-40 w-40" }, () => h("div", { style: "height: 1000px" }, "Content")));
    const viewport = page.getBySlot("scroll-area-viewport");
    await expect.element(viewport).toBeVisible();
    const element = viewport.element();
    expect(element.scrollHeight).toBeGreaterThan(element.clientHeight);
    await userEvent.wheel(viewport, { delta: { y: 200 } });
    await expect.poll(() => element.scrollTop).toBeGreaterThan(0);
  });
});
