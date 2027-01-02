import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const nikodynamo = resolve("nikodynamo");

function run(command, args) {
  const result = spawnSync(command, args, { cwd: nikodynamo, stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (!existsSync(resolve(nikodynamo, "node_modules/next"))) {
  run("npm", ["ci"]);
}

run("npm", ["run", "build:dist"]);
