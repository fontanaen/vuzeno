import { beforeAll } from "vitest";
import { commands, type Locator, locators } from "vitest/browser";
import "./styles.css";

declare module "vitest/browser" {
  interface BrowserCommands {
    stubNetwork: () => Promise<void>;
    resetMouse: () => Promise<void>;
    drag: (selector: string, from: [x: number, y: number], to: [x: number, y: number]) => Promise<void>;
  }
  interface LocatorSelectors {
    /** Finds a part by its `data-slot`, for parts without a role or a label. */
    getBySlot: (name: string) => Locator;
  }
}

locators.extend({
  getBySlot: (name: string) => `[data-slot="${name}"]`,
});

beforeAll(async () => {
  await commands.stubNetwork();
  await commands.resetMouse();
});
