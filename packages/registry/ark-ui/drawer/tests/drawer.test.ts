import { describe, expect, it } from "vitest";
import { commands, type Locator, page, userEvent } from "vitest/browser";
import { describeExamples } from "../../../tests/examples";
import { nextFrames, render } from "../../../tests/render";
import Basic from "../examples/basic.vue";
import NonDraggable from "../examples/non-draggable.vue";

await describeExamples("drawer");

/** Waits until the drawer is open and its slide animation is over, so that it can be dragged. */
async function settled(drawer: Locator) {
  await expect.element(drawer).toBeVisible();
  await Promise.all(
    drawer
      .element()
      .getAnimations()
      .map((animation) => animation.finished),
  );
}

describe("Drawer", () => {
  it("opens, and closes on Escape", async () => {
    await render(Basic);
    await page.getByRole("button", { name: "Open" }).first().click();
    const drawer = page.getByRole("dialog", { name: "Drawer Title" });
    await expect.element(drawer).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect.element(drawer).not.toBeInTheDocument();
  });

  it("closes when its content is dragged down", async () => {
    await render(Basic);
    await page.getByRole("button", { name: "Open" }).first().click();
    const drawer = page.getByRole("dialog", { name: "Drawer Title" });
    await settled(drawer);
    await commands.drag('[data-slot="drawer-content"] p', [10, 10], [10, 400]);
    await expect.element(drawer).not.toBeInTheDocument();
  });

  it("ignores a drag of its content when draggable is false", async () => {
    await render(NonDraggable);
    await page.getByRole("button", { name: "Open" }).first().click();
    const drawer = page.getByRole("dialog", { name: "Drawer Title" });
    await settled(drawer);
    await commands.drag('[data-slot="drawer-content"] p', [10, 10], [10, 400]);
    await nextFrames();
    await expect.element(drawer).toHaveAttribute("data-state", "open");
  });
});
