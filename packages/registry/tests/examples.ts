import path from "node:path";

export const root = path.join(import.meta.dirname, "..");

export interface Example {
  component: string;
  name: string;
  /** `component/name`, the key used in `known-issues.ts`. */
  id: string;
  path: string;
}

/**
 * The examples of one component, or of all of them. Files that a sibling imports, such as `tree-view/tree-node.vue`, are
 * parts that need props from it, so they are left out and tested through that sibling.
 */
export async function getExamples(component = "*"): Promise<Example[]> {
  const files = [...new Bun.Glob(`ark-ui/${component}/examples/*.vue`).scanSync(root)].sort();
  const parts = new Set<string>();
  await Promise.all(
    files.map(async (file) => {
      for (const [, part] of (await Bun.file(path.join(root, file)).text()).matchAll(/["']\.\/([\w-]+\.vue)["']/g)) {
        parts.add(path.join(path.dirname(file), part!));
      }
    }),
  );
  return files
    .filter((file) => !parts.has(file))
    .map((file) => {
      const component = file.split(path.sep)[1]!;
      const name = path.basename(file, ".vue");
      return { component, name, id: `${component}/${name}`, path: path.join(root, file) };
    });
}
