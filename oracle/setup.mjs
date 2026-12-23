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
