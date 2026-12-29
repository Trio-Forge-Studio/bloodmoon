// node tests/reference/transformers/setup.mjs
// Installs rbxts-transform-debug and rbxts-transform-env, in this checkout. The first is GitHub's
// main, which npm builds here: npm's own 2.2.0 crashes on a `$dbg` whose value is used.
// `tests/scripts/projects.mjs` runs them with the TypeScript of roblox-ts, as their own crashes with that.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const here = import.meta.dirname;
const names = Object.keys(JSON.parse(fs.readFileSync(path.join(here, "package.json"), "utf8")).dependencies);
if (!names.every(name => fs.existsSync(path.join(here, "node_modules", name, "out/index.js")))) {
	execSync("npm ci --no-audit --no-fund", { cwd: here, stdio: "inherit" });
}
