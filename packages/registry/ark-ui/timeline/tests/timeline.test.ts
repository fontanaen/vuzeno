import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { Timeline } from "../index";

await describeExamples("timeline");

describe("Timeline", () => {
  it("renders one item per entry", async () => {
    await render(() => h(Timeline.Root, () => ["Opened", "Merged"].map((title) => h(Timeline.Item, { key: title }, () => title))));
    expect(page.getBySlot("timeline-item").elements()).toHaveLength(2);
    await expect.element(page.getByText("Merged")).toBeVisible();
  });
});
