// node golden/projects.mjs [NAME]
// Rewrites what stock roblox-ts 3.0.0 makes of the projects in golden/projects.
//
// NAME/project/        the project. `packages` stands for its `node_modules`.
// NAME/args.txt        what the command line says besides the folder
// NAME/cases.txt       `=== a case`, then files that replace or join the project's: `--- PATH`
// NAME/files.txt       written: every file there is after a build that was not there before
// NAME/made/           written: those files, but for the runtime library's
// NAME/cases.out.txt   written: for each case what is wrong, or `ok` and the files that differ
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const here = path.join(import.meta.dirname, "projects");
const oracle = path.join(import.meta.dirname, "../oracle/node_modules");
const cli = path.join(oracle, "roblox-ts/out/CLI/cli.js");
const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-projects-")));
const put = (file, text) => {
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, text);
};
const slashes = p => p.replaceAll("\\", "/");

/** Every file under `dir` but those of packages, by path. */
function files(dir) {
	const out = new Map();
	for (const e of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
		const file = path.join(e.parentPath, e.name);
		const name = slashes(path.relative(dir, file));
		if (e.isFile() && !name.startsWith("node_modules/")) out.set(name, fs.readFileSync(file, "utf8"));
	}
	return new Map([...out].sort(([a], [b]) => (a < b ? -1 : 1)));
}

/** Builds the project with `extra` files over it. Answers what is wrong, and the files made. */
function build(name, extra) {
	const dir = path.join(temp, "project");
	fs.rmSync(dir, { recursive: true, force: true });
	fs.cpSync(path.join(here, name, "project"), dir, { recursive: true });
	if (fs.existsSync(path.join(dir, "packages"))) fs.renameSync(path.join(dir, "packages"), path.join(dir, "node_modules"));
	fs.mkdirSync(path.join(dir, "node_modules/@rbxts"), { recursive: true });
	for (const p of ["types", "compiler-types"]) fs.symlinkSync(path.join(oracle, "@rbxts", p), path.join(dir, "node_modules/@rbxts", p), "junction");
	const given = path.join(here, name, "args.txt");
	let args = fs.existsSync(given) ? fs.readFileSync(given, "utf8") : "";
	for (const [file, text] of extra) if (file === "args.txt") args = text; else put(path.join(dir, file), text);
	const before = files(dir);
	const done = spawnSync("node", [cli, ...args.split(/\s+/).filter(a => a !== "")], { cwd: dir, encoding: "utf8" });
	const said = slashes((done.stdout + done.stderr).replace(/\x1b\[[0-9;]*m/g, "")).replaceAll(`${slashes(dir)}/`, "");
	const wrong = new Set();
	const crashed = /^\s+at .*\(?(node:|file:|.*\.js:\d+)/m.test(said);
	if (crashed) wrong.add("crash");
	for (const [, at, line, code, why] of said.matchAll(/^(?:([^\s:]+):(\d+):\d+ - )?error (TS[ \w-]+): (.*(?:\n- .*|\nhttps.*)*)$/gm)) {
		const where = at === undefined ? "" : `${at}:${line}: `;
		wrong.add(`${where}${code === "TS roblox-ts" ? why.replaceAll("\n", " ") : code}`);
	}
	if (done.status !== 0 && wrong.size === 0) wrong.add(said.trim().replaceAll("\n", " "));
	const made = new Map([...files(dir)].filter(([f]) => !before.has(f)));
	return { wrong: [...wrong].sort(), made, said };
}
const is_library = f => /(^|\/)(RuntimeLib|Promise)\.lua$/.test(f);

for (const name of fs.readdirSync(here)) {
	if (process.argv[2] !== undefined && process.argv[2] !== name) continue;
	const base = build(name, []);
	if (base.wrong.length > 0) throw new Error(`${name}: ${base.said}`);
	fs.rmSync(path.join(here, name, "made"), { recursive: true, force: true });
	put(path.join(here, name, "files.txt"), [...base.made.keys()].map(f => `${f}\n`).join(""));
	for (const [f, text] of base.made) if (!is_library(f)) put(path.join(here, name, "made", f), text);

	const list = path.join(here, name, "cases.txt");
	if (!fs.existsSync(list)) continue;
	let out = "";
	for (const one of fs.readFileSync(list, "utf8").split(/^=== /m).slice(1)) {
		const [title, ...rest] = one.split(/^--- /m);
		const extra = rest.map(f => [f.slice(0, f.indexOf("\n")), f.slice(f.indexOf("\n") + 1)]);
		const { wrong, made } = build(name, extra);
		out += `=== ${title}`;
		if (wrong.length > 0) {
			out += wrong.map(w => `${w}\n`).join("");
			continue;
		}
		out += "ok\n";
		for (const [f, text] of made) if (base.made.get(f) !== text) out += `--- ${f}\n${is_library(f) ? "" : text}`;
	}
	fs.writeFileSync(path.join(here, name, "cases.out.txt"), out);
}
fs.rmSync(temp, { recursive: true, force: true });
