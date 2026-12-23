// node oracle/setup.mjs
// Installs the stock roblox-ts that package.json pins to compare with, and its source to
// read, in this checkout. Run it again after the pin moves.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

/** The commit the pinned `roblox-ts` was published from: `npm view roblox-ts@VERSION gitHead`. */
const COMMIT = "d8509931256e1a58575dbde0960892b07d0750a3";

const here = import.meta.dirname;
const source = path.join(here, "roblox-ts");
const run = (command, cwd = here) => execSync(command, { cwd, stdio: "inherit" });
const json = file => JSON.parse(fs.readFileSync(file, "utf8"));

const wanted = json(path.join(here, "package.json")).dependencies["roblox-ts"];
const installed = path.join(here, "node_modules/roblox-ts/package.json");
if (!fs.existsSync(installed) || json(installed).version !== wanted) run("npm ci --no-audit --no-fund");

if (!fs.existsSync(path.join(source, ".git"))) {
	run("git init --quiet roblox-ts");
	run("git remote add origin https://github.com/roblox-ts/roblox-ts.git", source);
}
let commit = "";
try {
	commit = execSync("git rev-parse --verify --quiet HEAD", { cwd: source, encoding: "utf8" }).trim();
} catch {
	// Nothing is checked out yet.
}
if (commit !== COMMIT) {
	run(`git fetch --quiet --depth 1 origin ${COMMIT}`, source);
	run(`git -c advice.detachedHead=false checkout --quiet --force ${COMMIT}`, source);
}
// What roblox-ts's own tests import, for `golden/conformance.mjs`. Their lock file is out of date.
const tests = path.join(source, "tests");
if (!fs.existsSync(path.join(tests, "node_modules/@rbxts/roact"))) {
	const packages = ["compiler-types@3.0.0-types.0", "types@1.0.965", "roact@1.4.4-ts.0", "services@1.5.3", "testez@0.4.2-ts.0"];
	const names = packages.map(p => `@rbxts/${p}`).join(" ");
	run(`npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund ${names}`, tests);
}
