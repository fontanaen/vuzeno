import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("tags-input");

describe("TagsInput", () => {
  it("adds tags with Enter and removes them", async () => {
    await render(Basic);
    await page.getByPlaceholder("Add Framework").click();
    await userEvent.keyboard("Vue{Enter}Nuxt{Enter}");
    const items = page.getBySlot("tags-input-item");
    await expect.poll(() => items.elements()).toHaveLength(2);

    await page.getByRole("button", { name: /delete tag vue/i }).click();
    await expect.poll(() => items.elements()).toHaveLength(1);
    await expect.element(items).toHaveTextContent("Nuxt");
  });
});
