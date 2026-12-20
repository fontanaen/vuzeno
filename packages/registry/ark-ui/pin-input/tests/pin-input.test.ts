import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("pin-input");

describe("PinInput", () => {
  it("moves to the next input and completes", async ({ page, mountFixture, emitted, type }) => {
    await mountFixture("pin-input/threeDigits");
    const inputs = page.getByRole("textbox");
    await inputs.nth(0).click();
    await type("12");
    await expect(inputs.nth(2)).toBeFocused();
    await type("3");
    await expect.poll(async () => (await emitted("valueComplete")).at(-1)).toMatchObject({ valueAsString: "123" });
  });
});
