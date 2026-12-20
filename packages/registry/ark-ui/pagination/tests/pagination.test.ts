import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("pagination");

describe("Pagination", () => {
  it("changes page from an item and the next trigger", async () => {
    await render(Basic);
    const current = () => document.querySelector('[aria-current="page"]')?.textContent?.trim();
    expect(current()).toBe("1");
    await page.getByRole("button", { name: "page 3", exact: true }).click();
    await expect.poll(current).toBe("3");
    await page.getByRole("button", { name: "next page" }).click();
    await expect.poll(current).toBe("4");
  });
});
