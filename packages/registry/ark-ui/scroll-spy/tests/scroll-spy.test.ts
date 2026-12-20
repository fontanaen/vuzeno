import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("scroll-spy");

describe("ScrollSpy", () => {
  it("follows the section in view", async () => {
    await render(Basic);
    await expect.element(page.getByText(/Active:/)).toHaveTextContent("Active: intro");
    document.querySelector("#api")!.scrollIntoView({ block: "start" });
    await expect.element(page.getByText(/Active:/)).toHaveTextContent("Active: api");
  });
});
