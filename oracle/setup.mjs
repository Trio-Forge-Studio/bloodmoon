// node oracle/setup.mjs
// Installs stock roblox-ts 3.0.0 to compare with, and its source to read, in this checkout.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const here = import.meta.dirname;
const run = command => execSync(command, { cwd: here, stdio: "inherit" });
if (!fs.existsSync(path.join(here, "node_modules/roblox-ts"))) run("npm ci --no-audit --no-fund");
if (!fs.existsSync(path.join(here, "roblox-ts"))) {
	run("git clone --quiet --depth 1 --branch v3.0.0 https://github.com/roblox-ts/roblox-ts.git roblox-ts");
}
// What roblox-ts's own tests import, for `golden/conformance.mjs`. Their lock file is out of date.
const tests = path.join(here, "roblox-ts/tests");
if (!fs.existsSync(path.join(tests, "node_modules/@rbxts/roact"))) {
	const packages = ["compiler-types@3.0.0-types.0", "types@1.0.965", "roact@1.4.4-ts.0", "services@1.5.3", "testez@0.4.2-ts.0"];
	const names = packages.map(p => `@rbxts/${p}`).join(" ");
	execSync(`npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund ${names}`, { cwd: tests, stdio: "inherit" });
}
