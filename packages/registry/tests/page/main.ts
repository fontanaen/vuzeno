import "../styles.css";
import { examples, fixtures } from "virtual:modules";
import axe from "axe-core";
import { type App, type Component, createApp } from "vue";
import { clearEmitted, getEmitted } from "./emitted";

/** `region` asks for page landmarks, which an isolated example does not have. */
const AXE_OPTIONS = { rules: { region: { enabled: false } }, resultTypes: ["violations"] } satisfies axe.RunOptions;

export interface Issue {
  /** The line to write in `known-issues.ts`. */
  id: string;
  detail: string;
}

let app: App | undefined;

function nextFrames() {
  return new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}

/** Removes what the previous test left on the page. */
function clearPage() {
  app?.unmount();
  app = undefined;
  document.body.replaceChildren();
  // A scroll lock or an open dialog leaves styles and attributes on these two.
  for (const element of [document.documentElement, document.body]) {
    for (const { name } of [...element.attributes]) {
      if (name !== "lang") {
        element.removeAttribute(name);
      }
    }
  }
  clearEmitted();
  window.scrollTo(0, 0);
}

function mountApp(component: Component, setup?: (app: App) => void) {
  const container = document.createElement("div");
  document.body.append(container);
  app = createApp(component);
  setup?.(app);
  app.mount(container);
}

async function loadExample(id: string) {
  const load = examples[id];
  if (!load) {
    throw new Error(`There is no example ${id}`);
  }
  return (await load()).default;
}

async function loadFixture(id: string) {
  const [component = "", name = ""] = id.split("/");
  const fixture = (await fixtures[component]?.())?.[name];
  if (!fixture) {
    throw new Error(`There is no fixture ${name} in ${component}.fixtures.ts`);
  }
  return fixture;
}

/**
 * Mounts a component and waits for its Zag machine, which starts after the component is mounted. What a test types before
 * that is overwritten with the initial value.
 */
async function mount(component: Component) {
  clearPage();
  mountApp(component);
  await nextFrames();
}

/** Under load, 2 gave a wrong result in 3% of the checks of the scroll areas, and 3 in none. */
const QUIET_FRAMES = 4;
/** For the examples that never stop changing, such as a running timer. */
const MAX_FRAMES = 30;

/**
 * Waits until the page stops changing. Zag measures the component and updates its attributes a few frames after the mount,
 * and an avatar or a cropper renders something else once its image has loaded. On a busy machine, axe would run before that.
 */
async function settle() {
  let quietFrames = 0;
  const observer = new MutationObserver(() => {
    quietFrames = 0;
  });
  observer.observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
  for (let frame = 0; quietFrames < QUIET_FRAMES && frame < MAX_FRAMES; ) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
    if ([...document.images].every((image) => image.complete)) {
      quietFrames++;
      frame++;
    } else {
      quietFrames = 0;
    }
  }
  observer.disconnect();
}

/** Keeps the message and drops what changes between runs: the component trace and the props it prints. */
function warningMessage(args: unknown[]) {
  const [message = ""] = args
    .map(String)
    .join(" ")
    .split(/\s+at </);
  return message
    .replace(/^\[Vue warn\]:?\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Mounts an example and returns everything wrong with it: thrown errors, console output and axe violations. */
async function checkExample(id: string): Promise<Issue[]> {
  const issues = new Map<string, string>();
  const report = (issue: string, detail = "") => void (issues.has(issue) || issues.set(issue, detail));

  // The previous component may still render while the example loads, so it must be gone before the console is watched.
  const example = await loadExample(id);
  clearPage();

  const { warn, error } = console;
  console.warn = (...args) => report(`warn: ${warningMessage(args)}`, args.map(String).join(" "));
  console.error = (...args) => report(`error: ${warningMessage(args)}`, args.map(String).join(" "));
  try {
    mountApp(example, ({ config }) => {
      config.errorHandler = (cause) => report(`throw: ${cause}`, cause instanceof Error ? cause.stack : "");
    });
    await settle();

    const { violations } = await axe.run(document.body, AXE_OPTIONS);
    for (const { id: rule, help, nodes } of violations) {
      report(`axe: ${rule}`, `${help}\n${nodes.map((node) => `  ${node.html.slice(0, 200)}`).join("\n")}`);
    }
  } finally {
    console.warn = warn;
    console.error = error;
  }
  return [...issues].map(([issue, detail]) => ({ id: issue, detail }));
}

const testPage = {
  mountExample: async (id: string) => mount(await loadExample(id)),
  mountFixture: async (id: string) => mount(await loadFixture(id)),
  checkExample,
  getEmitted,
  nextFrames,
};

declare global {
  interface Window {
    testPage: typeof testPage;
  }
}

window.testPage = testPage;
