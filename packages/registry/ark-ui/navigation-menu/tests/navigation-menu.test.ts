import { describe, describeExamples, expect, it } from "../../../tests/component";

await describeExamples("navigation-menu");

describe("NavigationMenu", () => {
  it("opens on click and closes on Escape, giving the focus back", async ({ page, mountExample, press }) => {
    await mountExample("navigation-menu/basic");
    const trigger = page.getByRole("button", { name: "Overview" });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("link", { name: /Quick Start/ })).toBeVisible();

    await press("Escape");
    await expect(page.getByRole("link", { name: /Quick Start/ })).toBeHidden();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toBeFocused();
  });

  it("opens on hover and switches panels between items", async ({ page, mountExample }) => {
    await mountExample("navigation-menu/basic");
    await page.getByRole("button", { name: "Overview" }).hover();
    await expect(page.getByRole("link", { name: /Quick Start/ })).toBeVisible();

    await page.getByRole("button", { name: "Guides" }).hover();
    await expect(page.getByRole("link", { name: /Animation/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /Quick Start/ })).toBeHidden();
  });

  it("places the panel under its trigger, or beside it when vertical", async ({ page, mountExample }) => {
    for (const [example, side] of [
      ["basic", "below"],
      ["vertical", "beside"],
    ] as const) {
      await mountExample(`navigation-menu/${example}`);
      const trigger = page.getByRole("button", { name: example === "basic" ? "Overview" : "Products" });
      await trigger.click();
      const link = page.getByRole("link", { name: example === "basic" ? /Quick Start/ : "Analytics" });
      await expect(link).toBeVisible();
      const triggerBox = (await trigger.boundingBox())!;
      const linkBox = (await link.boundingBox())!;
      if (side === "below") expect(linkBox.y).toBeGreaterThanOrEqual(triggerBox.y + triggerBox.height);
      else expect(linkBox.x).toBeGreaterThanOrEqual(triggerBox.x + triggerBox.width);
    }
  });

  it("moves between triggers with the arrow keys", async ({ page, mountExample, press }) => {
    await mountExample("navigation-menu/basic");
    await page.getByRole("button", { name: "Overview" }).focus();
    await press("ArrowRight");
    await expect(page.getByRole("button", { name: "Guides" })).toBeFocused();
    await press("ArrowRight");
    await expect(page.getByRole("link", { name: "Documentation" })).toBeFocused();
  });

  it("closes once a link is clicked", async ({ page, mountExample }) => {
    await mountExample("navigation-menu/basic");
    await page.getByRole("button", { name: "Overview" }).click();
    await page.getByRole("link", { name: /Styling/ }).click();
    await expect(page.getByRole("link", { name: /Styling/ })).toBeHidden();
  });

  it("stays open after a click on a link with closeOnClick false", async ({ page, mountFixture }) => {
    await mountFixture("navigation-menu/staysOpen");
    await page.getByRole("button", { name: "Products" }).click();
    await page.getByRole("link", { name: "Analytics" }).click();
    await page.evaluate(() => window.testPage.nextFrames());
    await expect(page.getByRole("link", { name: "Analytics" })).toBeVisible();
  });

  it("disables the trigger of a disabled item", async ({ page, mountFixture }) => {
    await mountFixture("navigation-menu/disabledItem");
    const trigger = page.getByRole("button", { name: "Resources" });
    await expect(trigger).toBeDisabled();
    await trigger.click({ force: true });
    await page.evaluate(() => window.testPage.nextFrames());
    await expect(page.getByRole("link", { name: "Blog" })).toBeHidden();
  });

  it("reports the open item through v-model, RootProvider and Context", async ({ page, mountExample }) => {
    for (const example of ["controlled", "root-provider", "context"]) {
      await mountExample(`navigation-menu/${example}`);
      await expect(page.getByText("Open: none")).toBeVisible();
      await page.getByRole("button", { name: "Resources" }).click();
      await expect(page.getByText("Open: resources")).toBeVisible();
    }
  });

  it("marks the current link", async ({ page, mountExample }) => {
    await mountExample("navigation-menu/current-link");
    await expect(page.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("link", { name: "About" })).not.toHaveAttribute("aria-current");
  });

  it("shows the open panel in the shared viewport", async ({ page, mountExample }) => {
    await mountExample("navigation-menu/viewport");
    await page.getByRole("button", { name: "Overview" }).click();
    const viewport = page.locator("[data-slot=navigation-menu-viewport]");
    await expect(viewport.getByRole("link", { name: /Quick Start/ })).toBeVisible();

    await page.getByRole("button", { name: "Guides" }).click();
    const link = viewport.getByRole("link", { name: /Animation/ });
    await expect(link).toBeVisible();
    await expect
      .poll(async () => {
        const [outer, inner] = [(await viewport.boundingBox())!, (await link.boundingBox())!];
        return inner.y >= outer.y && inner.y + inner.height <= outer.y + outer.height;
      })
      .toBe(true);
  });
});
