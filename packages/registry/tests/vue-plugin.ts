import path from "node:path";
import type { BunPlugin } from "bun";
import { compileScript, compileStyle, parse } from "vue/compiler-sfc";

const STYLE = /\?style=(\d+)$/;

/** Compiles `.vue` files, for the browser bundle (`Bun.build`) and for the server rendering tests (`Bun.plugin`). */
export function vuePlugin({ ssr = false } = {}): BunPlugin {
  return {
    name: "vue",
    setup(build) {
      const styles = new Map<string, string>();

      build.onLoad({ filter: /\.vue$/ }, async ({ path: filename }) => {
        const { descriptor, errors } = parse(await Bun.file(filename).text(), { filename });
        if (errors.length > 0) {
          throw errors[0];
        }
        const hash = Bun.hash(path.relative(import.meta.dirname, filename)).toString(36);
        const scoped = descriptor.styles.some((style) => style.scoped);
        const id = `data-v-${hash}`;
        // `isProd: false` keeps the prop checks, whose warnings the tests look for.
        const { content } = compileScript(descriptor, {
          id,
          isProd: false,
          inlineTemplate: true,
          genDefaultAs: "component",
          templateOptions: { ssr, ssrCssVars: descriptor.cssVars, scoped, compilerOptions: { scopeId: scoped ? id : undefined } },
        });
        const imports = ssr
          ? []
          : descriptor.styles.map((style, index) => {
              const { code, errors: styleErrors } = compileStyle({ id, filename, source: style.content, scoped: style.scoped });
              if (styleErrors.length > 0) {
                throw styleErrors[0];
              }
              styles.set(`${filename}?style=${index}`, code);
              return `import ${JSON.stringify(`${filename}?style=${index}`)};`;
            });
        return {
          loader: "ts",
          contents: [...imports, content, scoped ? `component.__scopeId = ${JSON.stringify(id)};` : "", "export default component;"].join("\n"),
        };
      });

      if (!ssr) {
        build.onResolve({ filter: STYLE }, ({ path: style }) => ({ path: style, namespace: "vue-style" }));
        build.onLoad({ filter: STYLE, namespace: "vue-style" }, ({ path: style }) => ({ loader: "css", contents: styles.get(style) ?? "" }));
      }
    },
  };
}
