import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("editable");

describe("Editable", () => {
  it("saves with Enter and reverts with Escape", async () => {
    await render(Basic);
    const edit = page.getByRole("button", { name: "edit" }).first();
    await edit.click();
    await page.getByRole("textbox").fill("Bonjour");
    await userEvent.keyboard("{Enter}");
    await expect.element(page.getBySlot("editable-preview")).toHaveTextContent("Bonjour");

    await edit.click();
    await page.getByRole("textbox").fill("Discarded");
    await userEvent.keyboard("{Escape}");
    await expect.element(page.getBySlot("editable-preview")).toHaveTextContent("Bonjour");
  });
});
