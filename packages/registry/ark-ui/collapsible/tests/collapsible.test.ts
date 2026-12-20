import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("collapsible");

describe("Collapsible", () => {
  it("toggles its content", async ({ page, mountExample }) => {
    await mountExample("collapsible/basic");
    const trigger = page.getByRole("button", { name: "What is Ark UI?" });
    const content = page.getByText(/Ark UI is a headless component library/);
    await expect(content).not.toBeVisible();
    await trigger.click();
    await expect(content).toBeVisible();
    await trigger.click();
    await expect(content).not.toBeVisible();
  });
});
