import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("rating-group");

describe("RatingGroup", () => {
  it("rates with the mouse and the keyboard", async () => {
    await render(Basic);
    await expect.element(page.getByRole("radio", { name: "3 stars" })).toBeChecked();
    await page.getByRole("radio", { name: "5 stars" }).click();
    await expect.element(page.getByRole("radio", { name: "5 stars" })).toBeChecked();
    await userEvent.keyboard("{ArrowLeft}");
    await expect.element(page.getByRole("radio", { name: "4 stars" })).toBeChecked();
  });
});
