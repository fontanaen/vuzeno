# Component tests

```bash
bun run test                 # everything
bun run test dialog          # one component
bun run test:watch dialog
```

The first run needs a browser: `cd packages/registry && bunx playwright install --only-shell chromium`.

| What | Where | Runs in |
| --- | --- | --- |
| Every example renders without an error, a Vue warning or an axe violation | `examples.ts`, called by each component test | Chromium |
| Behaviour of each component: mouse, keyboard, focus, `v-model` | `ark-ui/<name>/tests/<name>.test.ts` | Chromium |
| Every example renders on the server | `ssr.test.ts` | Node |
| `registry.json` matches the files on disk, every component has examples and tests | `registry.test.ts` | Node |

## Adding a component

Create `ark-ui/<name>/tests/<name>.test.ts`. `await describeExamples("<name>")` covers its examples. Then test what the
component adds itself. Ark UI and Zag already test their state machines, so one or two real interactions are enough.

Use `render` from `tests/render.ts`: it waits until the component reacts to input. Find elements by role and accessible name. Use `page.getBySlot("...")` for a part that has neither.

## Known problems

- `known-issues.ts` lists what was wrong with the examples when these tests were added. A test fails on a problem that is
  not listed, and on a listed one that is gone: fix it, then delete its line.
- `it.fails` marks a bug in a component. The test fails once the bug is fixed: change it to `it`.
