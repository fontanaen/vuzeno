import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("accordion");

describe("Accordion", () => {
  it("opens one item at a time", async ({ page, mountExample }) => {
    await mountExample("accordion/basic");
    const first = page.getByRole("button", { name: "What is Ark UI?" });
    const second = page.getByRole("button", { name: "How to get started?" });

    await first.click();
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText(/A headless component library/)).toBeVisible();

    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(first).toHaveAttribute("aria-expanded", "false");
  });

  it("moves between triggers with the arrow keys", async ({ page, mountExample, press }) => {
    await mountExample("accordion/basic");
    await page.getByRole("button", { name: "What is Ark UI?" }).click();
    await press("ArrowDown");
    await expect(page.getByRole("button", { name: "How to get started?" })).toBeFocused();
  });

  it("disables every item from the root, unless an item sets its own value", async ({ page, mountFixture }) => {
    await mountFixture("accordion/disabled");
    await expect(page.getByRole("button", { name: "First" })).toBeDisabled();
    await expect(page.getByRole("button", { name: "Second" })).toBeEnabled();
  });
});
