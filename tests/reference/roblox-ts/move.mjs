// node tests/reference/roblox-ts/move.mjs VERSION
// Moves the pin to another roblox-ts, such as `3.0.0-dev-1a2b3c4` or `next`, up to where the work
// in Blood begins. It takes half an hour, most of it roblox-ts compiling the fixtures.
//   1. writes the version and its commit wherever they are named, and the lock files anew
//   2. sets up every oracle with it: the expected files of the projects need them all
//   3. writes what is made from it: the runtime library and every expected file
//   4. lists the fixtures and cases it now has otherwise in `tests/fixtures/pending.txt`
//   5. says what changed: its source in `tests/reference/roblox-ts/moved.diff`, its texts, and the expected files
// `docs/architecture.md` says what is left to do by hand. Start with nothing uncommitted.
import fs from "node:fs";
import path from "node:path";
import { execFileSync, execSync } from "node:child_process";

const here = import.meta.dirname;
const root = path.join(here, "../../..");
const git = (args, cwd = root) => execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 1 << 30 });
const run = (command, cwd = root) => {
	console.log(`\n$ ${command}`);
	execSync(command, { cwd, stdio: "inherit" });
};
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const [asked] = process.argv.slice(2);
if (asked === undefined) throw new Error("name the version of roblox-ts to move to, or `next`");
if (git(["status", "--porcelain", "--untracked-files=no"]) !== "") throw new Error("commit what is changed here first");

const was = JSON.parse(read("tests/reference/roblox-ts/package.json")).dependencies["roblox-ts"];
const [, from] = /const COMMIT = "(\w+)"/.exec(read("tests/reference/roblox-ts/setup.mjs"));
const about = JSON.parse(execSync(`npm view roblox-ts@${asked} --json`, { encoding: "utf8" }));
const { version, gitHead: to, dependencies } = Array.isArray(about) ? about.at(-1) : about;
if (to === undefined) throw new Error(`npm does not say which commit roblox-ts@${version} is of: set COMMIT in tests/reference/roblox-ts/setup.mjs, and go on by hand`);
if (version === was) throw new Error(`the pin is at ${was} already`);
console.log(`from ${was} (${from})\nto   ${version} (${to})`);

// Expected files are written anew below, and `benchmark/results` says what was measured then.
const naming = places => git(["grep", "-lF", "-e", was, "-e", from, "--", ...places]).trim().split("\n");
const named = [...naming([".", ":!tests/fixtures/*", ":!benchmark/results/*", ":!*package-lock.json"]), ...naming(["tests/fixtures/*.mjs", "tests/fixtures/pending.txt"])];
for (const file of named) {
	fs.writeFileSync(path.join(root, file), read(file).replaceAll(was, version).replaceAll(from, to));
	console.log(`  ${file}`);
}
const locks = git(["grep", "-lF", was, "--", "*package-lock.json"]).trim();
for (const lock of locks === "" ? [] : locks.split("\n")) run("npm install --package-lock-only --ignore-scripts --no-audit --no-fund", path.join(root, path.dirname(lock)));

for (const one of ["roblox-ts", "typescript", "flamework", "transformers", "react"]) run(`node tests/reference/${one}/setup.mjs`);

// What to read, before anything that can fail.
const source = path.join(here, "roblox-ts");
git(["fetch", "--quiet", "--depth", "1", "origin", from], source);
fs.writeFileSync(path.join(here, "moved.diff"), git(["diff", from, to, "--", "src", "include", "package.json"], source));

run("node tests/scripts/refresh.mjs");
run("node tests/reference/flamework/refresh.mjs");

// What differs in more than the version it names.
const HEADER = /^(\s*--)? ?Compiled with roblox-ts v.*$/gm;
const before = file => git(["show", `HEAD:${file}`]).replace(HEADER, "");
const others = git(["diff", "--name-only", "--", "tests/fixtures"]).trim().split("\n")
	.filter(f => f !== "" && f !== "tests/fixtures/pending.txt" && !f.endsWith(".mjs") && before(f) !== (fs.existsSync(path.join(root, f)) ? read(f).replace(HEADER, "") : ""));
const pending = [];
const byHand = [];
for (const file of others) {
	const [, folder, name, ext] = /^golden\/(refused\/)?([^/]+)\.(luau|txt)$/.exec(file) ?? [];
	const written = ["ts", "tsx"].map(e => `tests/fixtures/${folder ?? ""}${name}.${e}`).find(f => name !== undefined && fs.existsSync(path.join(root, f)));
	if (written === undefined || (ext === "txt") !== (folder !== undefined)) byHand.push(file);
	else if (folder === undefined) pending.push(path.basename(written));
	else {
		const text = read(written);
		const cases = text.slice(text.indexOf("// ---\n") + 7).trimEnd().split("\n");
		const [old, now] = [before(file), read(file)].map(t => t.trimEnd().split("\n"));
		// The list is only for cases that one refuses and the other takes.
		if (cases.some((_, i) => old[i] !== now[i] && (old[i] === "ok") === (now[i] === "ok"))) byHand.push(file);
		cases.forEach((one, i) => (old[i] === "ok") !== (now[i] === "ok") && pending.push(`refused/${path.basename(written)}: ${one.replace(/ \/\/ (missed|differs|wording): .*$/, "")}`));
	}
}
fs.appendFileSync(path.join(root, "tests/fixtures/pending.txt"), pending.map(line => `${line}\n`).join(""));

const texts = git(["diff", "--stat", from, to, "--", "src/Shared/diagnostics.ts"], source).trim();
console.log(`
${git(["diff", "--stat", from, to, "--", "src", "include"], source)}
tests/reference/roblox-ts/moved.diff has all of that.${texts === "" ? "" : "\nIts texts changed: `packages/syntax/src/messages.blood` is written by hand."}
TypeScript is ${dependencies.typescript}: when that moved too, \`check/\` has to follow, and \`node tests/reference/roblox-ts/unicode.mjs\` runs again.
${pending.length} fixtures and cases are new in tests/fixtures/pending.txt.
${byHand.length === 0 ? "No other expected file differs." : `These differ too, and have no such list:\n${byHand.map(f => `  ${f}`).join("\n")}`}
`);
