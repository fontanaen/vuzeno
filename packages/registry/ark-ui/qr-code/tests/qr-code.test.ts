import { describe, expect, it } from "vitest";
import { h, ref } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { QrCode } from "../index";

await describeExamples("qr-code");

describe("QrCode", () => {
  it("draws a different pattern for another value", async () => {
    const value = ref("one");
    await render(() => h(QrCode.Root, { modelValue: value.value }, () => h(QrCode.Frame, () => h(QrCode.Pattern))));
    const pattern = () => document.querySelector("svg path")?.getAttribute("d");
    const first = pattern();
    expect(first).toBeTruthy();
    value.value = "two";
    await expect.poll(pattern).not.toBe(first);
  });
});
