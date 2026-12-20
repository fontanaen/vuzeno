import { describe, expect, it, vi } from "vitest";
import { page } from "vitest/browser";
import { h, ref } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { Button } from "../index";

await describeExamples("button");

describe("Button", () => {
  it("emits click, and not when disabled", async () => {
    const onClick = vi.fn();
    const disabled = ref(false);
    await render(() => h(Button, { onClick, disabled: disabled.value }, () => "Save"));
    await page.getByRole("button", { name: "Save" }).click();
    expect(onClick).toHaveBeenCalledOnce();

    disabled.value = true;
    await expect.element(page.getByRole("button", { name: "Save" })).toBeDisabled();
    (page.getByRole("button", { name: "Save" }).element() as HTMLButtonElement).click();
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("lets a class override the variant", async () => {
    await render(() => h(Button, { size: "lg", class: "h-20" }, () => "Save"));
    const button = page.getByRole("button", { name: "Save" });
    await expect.element(button).toHaveClass("h-20");
    await expect.element(button).not.toHaveClass("h-10");
  });

  it("renders its child with as-child", async () => {
    await render(() => h(Button, { asChild: true }, () => h("a", { href: "/docs" }, "Docs")));
    await expect.element(page.getByRole("link", { name: "Docs" })).toHaveAttribute("data-slot", "button");
    await expect.element(page.getByRole("button")).not.toBeInTheDocument();
  });
});
