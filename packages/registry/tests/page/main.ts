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

/** Replaces what the previous test left on the page. */
function replaceApp(component: Component, setup?: (app: App) => void) {
  app?.unmount();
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
  replaceApp(component);
  await nextFrames();
}

/** Waits for the images too: an avatar or a cropper renders something else once its image has loaded. */
async function settle() {
  await nextFrames();
  const loading = [...document.images].filter((image) => !image.complete);
  if (loading.length === 0) {
    return;
  }
  await Promise.all(loading.map((image) => new Promise((resolve) => ["load", "error"].forEach((event) => void image.addEventListener(event, resolve, { once: true })))));
  await nextFrames();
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

  const { warn, error } = console;
  console.warn = (...args) => report(`warn: ${warningMessage(args)}`, args.map(String).join(" "));
  console.error = (...args) => report(`error: ${warningMessage(args)}`, args.map(String).join(" "));
  try {
    replaceApp(await loadExample(id), ({ config }) => {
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
