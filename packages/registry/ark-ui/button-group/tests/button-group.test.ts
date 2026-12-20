import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("button-group");

describe("ButtonGroup", () => {
  it("groups its buttons under one name", async () => {
    await render(Basic);
    const group = page.getByRole("group", { name: "Actions" });
    await expect.element(group).toBeVisible();
    expect(group.getByRole("button").elements()).toHaveLength(3);
  });
});
