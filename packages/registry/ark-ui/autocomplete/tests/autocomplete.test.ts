import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("autocomplete");

describe("Autocomplete", () => {
  it("filters the options and selects one", async () => {
    await render(Basic);
    const input = page.getByRole("combobox");
    await input.fill("an");
    await expect.element(page.getByRole("option", { name: "Banana" })).toBeVisible();
    await expect.element(page.getByRole("option", { name: "Cherry" })).not.toBeInTheDocument();

    await page.getByRole("option", { name: "Banana" }).click();
    await expect.element(input).toHaveValue("Banana");
    await expect.element(page.getByRole("option", { name: "Banana" })).not.toBeInTheDocument();
  });

  it("shows the empty state when nothing matches", async () => {
    await render(Basic);
    await page.getByRole("combobox").fill("zzz");
    await expect.element(page.getByText("No results found")).toBeVisible();
  });
});
