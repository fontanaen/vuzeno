import fs from "node:fs";
import path from "node:path";
import tailwind from "bun-plugin-tailwind";
import { getExamples, root } from "./examples";
import { vuePlugin } from "./vue-plugin";

export const outdir = path.join(root, "node_modules/.cache/component-tests");

/** `{ "component/name": () => import(path) }` */
function lazyModules(entries: [id: string, path: string][]) {
  return `{${entries.map(([id, file]) => `${JSON.stringify(id)}: () => import(${JSON.stringify(file)})`).join(",\n")}}`;
}

/** Bundles the test page: every example and every fixture, each one in a chunk that loads when a test mounts it. */
async function build() {
  const examples = (await getExamples()).map((example): [string, string] => [example.id, example.path]);
  const fixtures = [...new Bun.Glob("ark-ui/*/tests/*.fixtures.ts").scanSync(root)].map((file): [string, string] => [path.basename(file, ".fixtures.ts"), path.join(root, file)]);

  fs.rmSync(outdir, { recursive: true, force: true });
  const { outputs } = await Bun.build({
    entrypoints: [path.join(import.meta.dirname, "page/main.ts")],
    outdir,
    target: "browser",
    splitting: true,
    // The development build of Vue, for its warnings.
    define: {
      "process.env.NODE_ENV": '"development"',
      __VUE_OPTIONS_API__: "true",
      __VUE_PROD_DEVTOOLS__: "false",
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "false",
    },
    plugins: [
      {
        name: "modules",
        setup({ onResolve, onLoad }) {
          onResolve({ filter: /^virtual:modules$/ }, () => ({ path: "modules", namespace: "virtual" }));
          onLoad({ filter: /^modules$/, namespace: "virtual" }, () => ({
            loader: "js",
            contents: `export const examples = ${lazyModules(examples)};\nexport const fixtures = ${lazyModules(fixtures)};`,
          }));
        },
      },
      vuePlugin(),
      tailwind,
    ],
  });

  // A chunk does not load its own styles, so the page links all of them.
  const styles = outputs
    .map((output) => path.basename(output.path))
    .filter((file) => file.endsWith(".css"))
    .sort();
  await Bun.write(
    path.join(outdir, "index.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Component tests</title>${styles.map((file) => `<link rel="stylesheet" href="/${file}">`).join("")}</head><body><script type="module" src="/main.js"></script></body></html>`,
  );
}

if (import.meta.main) {
  await build();
}
