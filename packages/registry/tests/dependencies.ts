import fs from "node:fs";
import path from "node:path";

const IMPORT = /\b(?:from\s*|import\s*\(?\s*)["']([^"'.][^"']*)["']/g;

/** Every package entry the registry sources import, e.g. `@ark-ui/vue/dialog`. */
export function registryDependencies(directory: string): string[] {
  const specifiers = new Set<string>();
  for (const file of fs.readdirSync(directory, { recursive: true, encoding: "utf8" })) {
    if (!/\.(vue|ts)$/.test(file) || file.endsWith(".test.ts")) {
      continue;
    }
    for (const [, specifier] of fs.readFileSync(path.join(directory, file), "utf8").matchAll(IMPORT)) {
      if (!specifier!.startsWith("@vuzeno/")) {
        specifiers.add(specifier!);
      }
    }
  }
  return [...specifiers].sort();
}
