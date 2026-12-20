import { describe, test } from "bun:test";
import path from "node:path";
import { chromium, type Page } from "flashwright";
import { expect } from "flashwright/test";
import { outdir } from "./build";
import { getExamples } from "./examples";
import { knownIssues } from "./known-issues";

export { describe } from "bun:test";
export { expect };

/** Enough to keep the CPU busy while the other tabs wait. More tabs compete for it and make the tests slower. */
const TABS = 4;

const PIXEL = Buffer.from("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", "base64");

async function launch() {
  const server = Bun.serve({
    port: 0,
    hostname: "localhost",
    fetch: ({ url }) => {
      const { pathname } = new URL(url);
      return new Response(Bun.file(path.join(outdir, pathname === "/" ? "index.html" : pathname)));
    },
  });
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  // Answers every request that leaves localhost, so no test depends on a remote image or API.
  await context.route(
    (url) => url.protocol.startsWith("http") && url.hostname !== "localhost",
    (route) => {
      const headers = { "access-control-allow-origin": "*" };
      return route.request().resourceType() === "image" ? route.fulfill({ contentType: "image/gif", body: PIXEL, headers }) : route.fulfill({ json: { results: [] }, headers });
    },
  );
  return { context, url: server.url.href };
}

/** One browser per worker process, for all the test files it runs. It stops with the process. */
let session: ReturnType<typeof launch> | undefined;

interface Tab {
  page?: Page;
  /** Unset until the page is loaded, and after a failed test, which may leave anything behind. */
  ready?: boolean;
}

/**
 * A test mostly waits for animation frames, so a worker runs several at once, each in its own tab. Reloading
 * the page between files would double the duration of the suite, so `mount` cleans it instead.
 */
const freeTabs: Tab[] = Array.from({ length: TABS }, () => ({}));
const waiting: ((tab: Tab) => void)[] = [];

async function withPage<T>(callback: (page: Page) => Promise<T>): Promise<T> {
  const tab = freeTabs.pop() ?? (await new Promise<Tab>((resolve) => waiting.push(resolve)));
  try {
    session ??= launch();
    const { context, url } = await session;
    tab.page ??= await context.newPage();
    if (!tab.ready) {
      await tab.page.goto(url);
    }
    tab.ready = false;
    // The mouse may be left over the component by the previous test.
    await tab.page.mouse.move(-10, -10);
    const result = await callback(tab.page);
    tab.ready = true;
    return result;
  } finally {
    const next = waiting.shift();
    if (next) {
      next(tab);
    } else {
      freeTabs.push(tab);
    }
  }
}

interface TestContext {
  page: Page;
  /** Mounts `ark-ui/<component>/examples/<name>.vue`. */
  mountExample: (id: `${string}/${string}`) => Promise<void>;
  /** Mounts the export `<name>` of `ark-ui/<component>/tests/<component>.fixtures.ts`. */
  mountFixture: (id: `${string}/${string}`) => Promise<void>;
  /** Presses keys one by one. */
  press: (...keys: string[]) => Promise<void>;
  type: (text: string) => Promise<void>;
  /** What the listeners made with `record(name)` received. */
  emitted: (name: string) => Promise<unknown[]>;
}

function createContext(page: Page): TestContext {
  // Zag moves the focus and the highlighted item in an animation frame. A key sent before that goes to the wrong element.
  const nextFrames = () => page.evaluate(() => window.testPage.nextFrames());
  return {
    page,
    press: async (...keys) => {
      for (const key of keys) {
        await nextFrames();
        await page.keyboard.press(key);
      }
    },
    type: async (text) => {
      await nextFrames();
      await page.keyboard.type(text);
    },
    mountExample: (id) => page.evaluate((example) => window.testPage.mountExample(example), id),
    mountFixture: (id) => page.evaluate((fixture) => window.testPage.mountFixture(fixture), id),
    emitted: (name) => page.evaluate((event) => window.testPage.getEmitted(event), name),
  };
}

type TestBody = (context: TestContext) => Promise<void>;

/** Keeps only the frames of the test: Bun prints the source of the first one, which is a minified bundle of Flashwright. */
function cleanError(error: unknown) {
  if (!(error instanceof Error)) {
    return error;
  }
  const clean = new Error(error.message);
  const frames = error.stack?.split("\n").filter((line) => /^\s+at /.test(line) && !line.includes("node_modules")) ?? [];
  clean.stack = [`Error: ${error.message}`, ...frames].join("\n");
  return clean;
}

async function run(body: TestBody) {
  try {
    await withPage((page) => body(createContext(page)));
  } catch (error) {
    throw cleanError(error);
  }
}

/** A test that gets the browser page. */
export function it(name: string, body: TestBody) {
  test.concurrent(name, () => run(body));
}

/** Marks a known bug: the test fails once the bug is fixed. */
it.failing = (name: string, body: TestBody) => {
  test.concurrent
    .failing(name, () => run(body));
};

/** A part by its `data-slot`, for parts without a role or a label. */
export function slot(name: string) {
  return `[data-slot="${name}"]`;
}

/**
 * Mounts every example of a component. An example must render without an error, a Vue warning or an accessibility
 * violation, except for what `known-issues.ts` lists. Call it first in every test file.
 */
export async function describeExamples(component: string) {
  const examples = await getExamples(component);

  describe("examples", () => {
    for (const { id, name } of examples) {
      test.concurrent(name, async () => {
        const issues = await withPage((page) => page.evaluate((example) => window.testPage.checkExample(example), id));
        const known = knownIssues[id] ?? [];

        const added = issues.filter((issue) => !known.includes(issue.id));
        if (added.length > 0) {
          throw new Error(`${id} has new issues:\n\n${added.map((issue) => `${issue.id}\n${issue.detail}`).join("\n\n")}`);
        }
        const fixed = known.filter((issue) => !issues.some(({ id: found }) => found === issue));
        if (fixed.length > 0) {
          throw new Error(`${id} no longer has these issues, remove them from tests/known-issues.ts:\n\n${fixed.join("\n")}`);
        }
      });
    }
  });
}
