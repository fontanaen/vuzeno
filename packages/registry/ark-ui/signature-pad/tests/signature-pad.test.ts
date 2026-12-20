import { describe, expect, it } from "vitest";
import { commands, page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("signature-pad");

describe("SignaturePad", () => {
  it("draws a stroke and clears it", async () => {
    await render(Basic);
    const paths = () => document.querySelectorAll('[data-part="segment"] path').length;
    await commands.drag('[data-slot="signature-pad-control"]', [20, 20], [120, 60]);
    await expect.poll(paths).toBe(1);
    await page.getByRole("button", { name: /clear/i }).click();
    await expect.poll(paths).toBe(0);
  });
});
