import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("steps");

describe("Steps", () => {
  it("walks through the steps to the end", async ({ page, mountExample }) => {
    await mountExample("steps/basic");
    const next = page.getByRole("button", { name: "Next" });
    await expect(page.getByText("First - Contact Info")).toBeVisible();
    await next.click();
    await expect(page.getByText("Second - Date & Time")).toBeVisible();
    await expect(page.getByText("First - Contact Info")).not.toBeVisible();
    await next.click();
    await next.click();
    await expect(page.getByText(/Steps Complete/)).toBeVisible();
    await expect(next).toBeDisabled();
  });
});
