import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import Basic from "../examples/basic.vue";

await describeExamples("file-upload");

describe("FileUpload", () => {
  it("lists the chosen files and removes one", async () => {
    await render(Basic);
    const input = document.querySelector<HTMLInputElement>('input[type="file"]')!;
    await userEvent.upload(input, [new File(["a"], "a.txt", { type: "text/plain" }), new File(["b"], "b.txt", { type: "text/plain" })]);
    await expect.element(page.getByText("a.txt")).toBeVisible();
    await page.getByRole("button", { name: /delete file a.txt/i }).click();
    await expect.element(page.getByText("a.txt")).not.toBeInTheDocument();
    await expect.element(page.getByText("b.txt")).toBeVisible();
  });
});
