import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";
import { Avatar } from "../index";

await describeExamples("avatar");

describe("Avatar", () => {
  it("shows the image once it has loaded", async () => {
    await render(Basic);
    await expect.element(page.getByRole("img")).toBeVisible();
    await expect.element(page.getByText("CN")).not.toBeVisible();
  });

  it("shows the fallback without an image", async () => {
    await render(() => h(Avatar.Root, () => h(Avatar.Fallback, () => "ZN")));
    await expect.element(page.getByText("ZN")).toBeVisible();
  });
});
