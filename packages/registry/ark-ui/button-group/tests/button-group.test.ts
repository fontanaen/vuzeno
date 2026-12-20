import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("button-group");

describe("ButtonGroup", () => {
  it("groups its buttons under one name", async ({ page, mountExample }) => {
    await mountExample("button-group/basic");
    const group = page.getByRole("group", { name: "Actions" });
    await expect(group).toBeVisible();
    await expect(group.getByRole("button")).toHaveCount(3);
  });
});
