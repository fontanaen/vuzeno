import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("tooltip");

describe("Tooltip", () => {
  it("opens on hover and describes its trigger", async ({ page, mountExample, press }) => {
    await mountExample("tooltip/basic");
    const trigger = page.getByRole("button", { name: "Hover Me" });
    await trigger.hover();
    await expect(page.getByRole("tooltip")).toContainText("I am a tooltip!");
    await expect(trigger).toHaveAccessibleDescription("I am a tooltip!");
    await press("Escape");
    await expect(page.getByRole("tooltip")).toHaveCount(0);
  });
});
