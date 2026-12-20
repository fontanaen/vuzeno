import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("typography");

describe("Typography", () => {
  it("renders semantic elements", async () => {
    await render(Basic);
    await expect.element(page.getByRole("heading", { level: 1 })).toMatchTextContent(/Taxing Laughter/);
    await expect.element(page.getByRole("heading", { level: 2 }).first()).toBeVisible();
    await expect.element(page.getByRole("list").first()).toBeVisible();
    await expect.element(page.getByRole("table")).toBeVisible();
  });
});
