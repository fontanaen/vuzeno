import axe from "axe-core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { type App, type Component, createApp } from "vue";
import { getExamples } from "./example-modules";
import { knownIssues } from "./known-issues";
import { nextFrames } from "./render";

/** `region` asks for page landmarks, which an isolated example does not have. */
const AXE_OPTIONS = { rules: { region: { enabled: false } }, resultTypes: ["violations"] } satisfies axe.RunOptions;

/** Waits for the images too: an avatar or a cropper renders something else once its image has loaded. */
async function settle() {
  await nextFrames();
  await Promise.all([...document.images].map((image) => image.complete || new Promise((resolve) => ["load", "error"].forEach((event) => void image.addEventListener(event, resolve, { once: true })))));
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
async function findIssues(example: Component, onMounted: (app: App) => void) {
  const issues = new Map<string, string>();
  const report = (issue: string, detail = "") => issues.has(issue) || issues.set(issue, detail);

  vi.spyOn(console, "warn").mockImplementation((...args) => void report(`warn: ${warningMessage(args)}`, args.map(String).join(" ")));
  vi.spyOn(console, "error").mockImplementation((...args) => void report(`error: ${warningMessage(args)}`, args.map(String).join(" ")));

  const root = document.createElement("div");
  document.body.append(root);
  const app = createApp(example);
  app.config.errorHandler = (error) => void report(`throw: ${error}`, error instanceof Error ? error.stack : "");
  onMounted(app);
  app.mount(root);
  await settle();

  const { violations } = await axe.run(document.body, AXE_OPTIONS);
  for (const { id, help, nodes } of violations) {
    report(`axe: ${id}`, `${help}\n${nodes.map((node) => `  ${node.html.slice(0, 200)}`).join("\n")}`);
  }
  return issues;
}

/**
 * Mounts every example of a component in the browser. An example must render without an error, a Vue warning or an
 * accessibility violation, except for what `known-issues.ts` lists.
 */
export async function describeExamples(component: string) {
  const examples = await getExamples(component);

  describe("examples", () => {
    let app: App | undefined;

    afterEach(() => {
      app?.unmount();
      app = undefined;
      document.body.replaceChildren();
      vi.restoreAllMocks();
    });

    it.each(examples)("$name", async ({ id, load }) => {
      const { default: example } = await load();
      const issues = await findIssues(example, (instance) => {
        app = instance;
      });
      const known = knownIssues[id] ?? [];

      const added = [...issues].filter(([issue]) => !known.includes(issue));
      if (added.length > 0) {
        expect.fail(`${id} has new issues:\n\n${added.map(([issue, detail]) => `${issue}\n${detail}`).join("\n\n")}`);
      }
      const fixed = known.filter((issue) => !issues.has(issue));
      if (fixed.length > 0) {
        expect.fail(`${id} no longer has these issues, remove them from tests/known-issues.ts:\n\n${fixed.join("\n")}`);
      }
    });
  });
}
