import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("splitter");

describe("Splitter", () => {
  it("resizes its panels with the keyboard", async () => {
    await render(Basic);
    const handle = page.getByRole("separator", { name: "Resize" });
    const before = Number(handle.element().getAttribute("aria-valuenow"));
    (handle.element() as HTMLElement).focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect.poll(() => Number(handle.element().getAttribute("aria-valuenow"))).toBeLessThan(before);
  });
});
