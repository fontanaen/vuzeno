import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("empty");

describe("Empty", () => {
  it("renders its parts", async () => {
    await render(Basic);
    await expect.element(page.getByText("No Projects Yet")).toBeVisible();
    await expect.element(page.getByRole("button", { name: "Create Project" })).toBeVisible();
  });
});
