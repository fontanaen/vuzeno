import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("input-group");

describe("InputGroup", () => {
  it("focuses the input when an addon is clicked", async () => {
    await render(Basic);
    await page.getByText("12 results").click();
    await expect.element(page.getByRole("textbox")).toHaveFocus();
  });
});
