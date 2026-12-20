import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("toc");

describe("Toc", () => {
  it("highlights the section in view", async () => {
    await render(Basic);
    const link = (name: string) => page.getByRole("navigation").getByRole("link", { name, exact: true });
    await expect.element(link("Item 1")).toHaveAttribute("data-active");
    document.querySelector("#rounded-2-2")!.scrollIntoView({ block: "start" });
    await expect.element(link("Item 2.2")).toHaveAttribute("data-active");
    await expect.element(link("Item 1")).not.toHaveAttribute("data-active");
  });
});
