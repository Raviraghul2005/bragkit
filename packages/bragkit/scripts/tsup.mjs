// Runs tsup with more memory. With one entry per component, writing the type files
// needs more than Node's default heap (it ran out at 51 components).
import { spawnSync } from "node:child_process";

const heap = "--max-old-space-size=8192";
const options = `${process.env.NODE_OPTIONS ?? ""} ${heap}`.trim();
const run = spawnSync("npx", ["tsup", ...process.argv.slice(2)], { stdio: "inherit", shell: true, env: { ...process.env, NODE_OPTIONS: options } });
process.exit(run.status ?? 1);
