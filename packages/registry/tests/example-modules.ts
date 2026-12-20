/// <reference types="vite/client" />
import type { Component } from "vue";

const modules = import.meta.glob<{ default: Component }>("../ark-ui/*/examples/*.vue");
const sources = import.meta.glob<string>("../ark-ui/*/examples/*.vue", { query: "?raw", import: "default" });

export interface Example {
  component: string;
  name: string;
  /** `component/name`, the key used in `known-issues.ts`. */
  id: string;
  load: () => Promise<{ default: Component }>;
}

function parse(path: string) {
  const [component, , file] = path.replace("../ark-ui/", "").split("/") as [string, string, string];
  return { component, file };
}

/**
 * The examples of one component, or of all of them. Files that a sibling imports, such as `tree-view/tree-node.vue`, are
 * parts that need props from it, so they are left out and tested through that sibling.
 */
export async function getExamples(only?: string): Promise<Example[]> {
  const paths = Object.keys(modules).filter((path) => !only || parse(path).component === only);
  const imported = new Set<string>();
  await Promise.all(
    paths.map(async (path) => {
      const { component } = parse(path);
      for (const [, file] of (await sources[path]!()).matchAll(/["']\.\/([\w-]+\.vue)["']/g)) {
        imported.add(`${component}/${file}`);
      }
    }),
  );
  return paths
    .map((path) => ({ path, ...parse(path) }))
    .filter(({ component, file }) => !imported.has(`${component}/${file}`))
    .map(({ path, component, file }) => {
      const name = file.replace(".vue", "");
      return { component, name, id: `${component}/${name}`, load: modules[path]! };
    });
}
