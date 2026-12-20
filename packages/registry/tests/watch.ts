import fs from "node:fs";
import { root } from "./examples";

/** `bun test --watch` does not see the components, which are bundled for the browser, so this runs `bun run test` again on each change. */
let running: Bun.Subprocess | undefined;
let timer: Timer | undefined;

function run() {
  running?.kill();
  running = Bun.spawn(["bun", "run", "test", ...process.argv.slice(2)], { cwd: root, stdio: ["inherit", "inherit", "inherit"] });
}

for (const directory of ["ark-ui", "tests"]) {
  fs.watch(`${root}/${directory}`, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(run, 100);
  });
}

run();
