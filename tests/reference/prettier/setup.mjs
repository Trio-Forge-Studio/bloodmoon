// node tests/reference/prettier/setup.mjs
// Installs the Prettier that package.json pins to compare with, and its source to read, in this
// checkout. Run it again after the pin moves.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

/** The commit of the pinned version: its tag in Prettier's repository. */
const COMMIT = "1e091656dc8fc802b8b555db8ce891fbdc130bca";

const here = import.meta.dirname;
const source = path.join(here, "prettier");
const run = (command, cwd = here) => execSync(command, { cwd, stdio: "inherit" });
const json = file => JSON.parse(fs.readFileSync(file, "utf8"));

const wanted = json(path.join(here, "package.json")).dependencies.prettier;
const installed = path.join(here, "node_modules/prettier/package.json");
if (!fs.existsSync(installed) || json(installed).version !== wanted) run("npm ci --no-audit --no-fund");

if (!fs.existsSync(path.join(source, ".git"))) {
	run("git init --quiet prettier");
	run("git remote add origin https://github.com/prettier/prettier.git", source);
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
