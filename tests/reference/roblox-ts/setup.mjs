// node tests/reference/roblox-ts/setup.mjs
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
// What roblox-ts's own tests import, for `tests/scripts/conformance.mjs`.
const tests = path.join(source, "tests");
const roact = path.join(tests, "node_modules/@rbxts/roact/package.json");
const locked = json(path.join(tests, "package-lock.json")).packages["node_modules/@rbxts/roact"].version;
if (!fs.existsSync(roact) || json(roact).version !== locked) run("npm ci --ignore-scripts --no-audit --no-fund", tests);
