import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("card");

describe("Card", () => {
  it("renders its parts and merges the class", async () => {
    await render(Basic);
    await expect.element(page.getByText("Marketing-site")).toBeVisible();
    await expect.element(page.getByText("Production environment")).toBeVisible();
    await expect.element(page.getByRole("button", { name: "Redeploy" })).toBeVisible();
    expect(page.getByText("Marketing-site").element().closest(".w-\\[350px\\]")).not.toBeNull();
  });
});
