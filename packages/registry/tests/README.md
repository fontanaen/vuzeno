# Component tests

```bash
bun run test                 # everything
bun run test dialog          # one component
bun run test:watch dialog
```

The first run needs a browser: `cd packages/registry && bunx --bun playwright install --only-shell chromium`.

Everything runs on Bun: `bun test` runs the tests, `Bun.build` bundles the page, and
[Flashwright](https://github.com/xcodebeast/flashwright), a fork of Playwright with the same API, drives headless Chromium.

| What | Where | Runs in |
| --- | --- | --- |
| Every example renders without an error, a Vue warning or an axe violation | `describeExamples` in `component.ts`, called by each component test | Chromium |
| Behaviour of each component: mouse, keyboard, focus, `v-model` | `ark-ui/<name>/tests/<name>.test.ts` | Chromium |
| Every example renders on the server | `ssr.test.ts` | Bun |
| `registry.json` matches the files on disk, every component has examples and tests | `registry.test.ts` | Bun |

## How it works

1. `build.ts` bundles all the examples and fixtures into one page, in about a second. `vue-plugin.ts` compiles the `.vue` files.
2. `bun test` starts 4 worker processes. Each one has a browser with 4 tabs and runs the tests of a file concurrently, because
   a test mostly waits for animation frames.
3. A test runs in Bun, not in the page. It mounts a component by name, then uses the Playwright API.

Always go through `bun run test`: `bun test` alone does not rebuild the page.

## Adding a component

Create `ark-ui/<name>/tests/<name>.test.ts`. `await describeExamples("<name>")` covers its examples. Then test what the
component adds itself. Ark UI and Zag already test their state machines, so one or two real interactions are enough.

```ts
it("closes on Escape", async ({ page, mountExample, press }) => {
  await mountExample("menu/basic");
  await page.getByRole("button", { name: "File" }).click();
  await press("Escape");
  await expect(page.getByRole("menu")).toHaveCount(0);
});
```

- Import `describe`, `it` and `expect` from `tests/component.ts`, not from `bun:test`.
- When no example fits, export a component from `ark-ui/<name>/tests/<name>.fixtures.ts` and mount it with
  `mountFixture("<name>/<export>")`. A listener made with `record("select")` is read with `await emitted("select")`.
- Use `press` and `type` instead of `page.keyboard`: they wait until Zag has moved the focus.
- Find elements by role and accessible name. Use `page.locator(slot("..."))` for a part that has neither.
- Tests of a file run at the same time, each in its own tab. Do not share state between them.

## Known problems

- `known-issues.ts` lists what was wrong with the examples when these tests were added. A test fails on a problem that is
  not listed, and on a listed one that is gone: fix it, then delete its line.
- `it.failing` marks a bug in a component. The test fails once the bug is fixed: change it to `it`.
