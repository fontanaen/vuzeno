import type {} from "@vitest/browser-playwright";
import type { BrowserContext } from "playwright";
import type { BrowserCommand } from "vitest/node";

const PIXEL = Buffer.from("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", "base64");
const stubbed = new WeakSet<BrowserContext>();

/** Answers every request that leaves localhost, so no test depends on a remote image or API. */
export const stubNetwork: BrowserCommand<[]> = async ({ context }) => {
  if (stubbed.has(context)) {
    return;
  }
  stubbed.add(context);
  await context.route(
    (url) => url.protocol.startsWith("http") && url.hostname !== "localhost",
    (route) => {
      if (route.request().resourceType() === "image") {
        return route.fulfill({ contentType: "image/gif", body: PIXEL, headers: { "access-control-allow-origin": "*" } });
      }
      return route.fulfill({ json: { results: [] }, headers: { "access-control-allow-origin": "*" } });
    },
  );
};

/** Moves the mouse out of the page. It is shared by every file that runs in the same tab, so it may be left over an example. */
export const resetMouse: BrowserCommand<[]> = async ({ page }) => {
  await page.mouse.move(-10, -10);
};

/** Drags with the real mouse between two points, relative to the top left corner of the element. */
export const drag: BrowserCommand<[selector: string, from: [x: number, y: number], to: [x: number, y: number]]> = async ({ page, iframe }, selector, from, to) => {
  const box = await iframe.locator(selector).boundingBox();
  if (!box) {
    throw new Error(`drag: ${selector} is not visible`);
  }
  await page.mouse.move(box.x + from[0], box.y + from[1]);
  await page.mouse.down();
  await page.mouse.move(box.x + to[0], box.y + to[1], { steps: 10 });
  await page.mouse.up();
};
