import { describe, expect, it, vi } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("clipboard");

describe("Clipboard", () => {
  it("copies its value", async () => {
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    await render(Basic);
    await expect.element(page.getByRole("textbox")).toHaveValue("https://ark-ui.com");
    await page.getByRole("button", { name: "Copy to clipboard" }).first().click();
    await expect.poll(() => writeText.mock.calls).toEqual([["https://ark-ui.com"]]);
  });
});
