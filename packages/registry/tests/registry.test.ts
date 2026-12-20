import { describe, expect, it } from "bun:test";
import fs from "node:fs";
import path from "node:path";
import registry from "../registry.json";

const root = path.join(import.meta.dirname, "..");
const components = fs
  .readdirSync(path.join(root, "ark-ui"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

function filesIn(directory: string) {
  if (!fs.existsSync(directory)) {
    return [];
  }
  return fs.readdirSync(directory, { withFileTypes: true }).filter((entry) => entry.isFile() && !entry.name.startsWith("."));
}

describe("registry", () => {
  it("publishes every component folder", () => {
    expect(registry.items.map((item) => item.name).sort()).toEqual(components);
  });

  it.each(registry.items)("$name lists exactly the files it needs", (item) => {
    const published = item.files.map((file) => file.path).sort();
    const onDisk = filesIn(path.join(root, "ark-ui", item.name))
      .map((entry) => `ark-ui/${item.name}/${entry.name}`)
      .sort();
    expect(published, "run scripts/sync-registry.ts").toEqual(onDisk);
  });

  it.each(registry.items)("$name depends on existing registry items", (item) => {
    const names = item.registryDependencies.filter((dependency) => dependency.startsWith("@vuzeno/")).map((dependency) => dependency.replace("@vuzeno/", ""));
    expect(names.filter((name) => !components.includes(name))).toEqual([]);
  });

  it.each(components)("%s has examples and a test file", (name) => {
    expect(filesIn(path.join(root, "ark-ui", name, "examples")).length).toBeGreaterThan(0);
    expect(fs.existsSync(path.join(root, "ark-ui", name, "tests", `${name}.test.ts`))).toBe(true);
  });
});
