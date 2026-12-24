// node golden/projects.mjs [NAME [TEXT]]
// Rewrites what stock roblox-ts makes of the projects in golden/projects. With TEXT, only what
// it makes of the cases of NAME whose titles have it, and of new ones.
//
// NAME/project/        the project. `packages` stands for its `node_modules`.
// NAME/args.txt        what the command line says besides the folder
// NAME/cases.txt       `=== a case`, then files that replace or join the project's: `--- PATH`
// NAME/files.txt       written: every file there is after a build that was not there before
// NAME/made/           written: those files, but for the runtime library's
// NAME/cases.out.txt   written: for each case what is wrong, or `ok` and the files that differ,
//                      then `wrote PATH` after what is wrong and `removed PATH` for old files,
//                      and `warns of WHAT` for each warning the project itself does not give
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

const here = path.join(import.meta.dirname, "projects");
const oracle = path.join(import.meta.dirname, "../oracle/node_modules");
const cli = path.join(oracle, "roblox-ts/out/CLI/cli.js");
const flamework = path.join(import.meta.dirname, "../oracle-flamework/node_modules/rbxts-transformer-flamework");
const [, , only, some] = process.argv;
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
		// What it keeps of a build for the next one is not Bloodmoon's to write.
		if (e.isFile() && !name.startsWith("node_modules/") && !name.endsWith(".tsbuildinfo")) out.set(name, fs.readFileSync(file, "utf8"));
	}
	return new Map([...out].sort(([a], [b]) => (a < b ? -1 : 1)));
}

// roblox-ts is loaded once, since most of what a run of its command costs is loading it. It
// remembers the folder it starts in, so every project is built in the same one.
const dir = path.join(temp, "project");
fs.mkdirSync(dir);
process.chdir(dir);
const load = createRequire(cli);
const { DiagnosticService } = load("../TSTransformer/classes/DiagnosticService.js");
let heard = "";
const crash = why => {
	if (why !== "exit") heard += `\n${why?.stack ?? why}\n`;
	process.exitCode = 1;
};
process.on("unhandledRejection", crash);
const { exit } = process;

/** Runs `rbxtsc` in this process. Answers what it says, and its exit status. */
async function rbxtsc(args) {
	const write = [process.stdout.write, process.stderr.write];
	process.stdout.write = process.stderr.write = text => ((heard += text), true);
	process.exit = () => {
		throw "exit";
	};
	process.argv = ["node", cli, ...args];
	process.exitCode = 0;
	heard = "";
	delete load.cache[cli];
	try {
		load(cli);
	} catch (e) {
		crash(e);
	}
	for (let i = 0; i < 5; i++) await new Promise(done => setTimeout(done, 0));
	const answer = { said: heard, status: process.exitCode };
	[process.stdout.write, process.stderr.write] = write;
	process.exit = exit;
	process.exitCode = 0;
	DiagnosticService.flush();
	return answer;
}

// The declarations of Roblox have to be in the project itself: roblox-ts knows them by their path.
const own = path.join(temp, "own");
const LIBRARY = ["types", "compiler-types"];
for (const p of LIBRARY) fs.cpSync(path.join(oracle, "@rbxts", p), path.join(own, p), { recursive: true });

/** Builds the project with `extra` files over it. Answers what is wrong, and the files made. */
async function build(name, extra) {
	const inside = path.join(dir, "node_modules/@rbxts");
	for (const p of LIBRARY) if (fs.existsSync(path.join(inside, p))) fs.renameSync(path.join(inside, p), path.join(own, p));
	for (const f of fs.readdirSync(dir)) fs.rmSync(path.join(dir, f), { recursive: true, force: true });
	fs.cpSync(path.join(here, name, "project"), dir, { recursive: true });
	if (fs.existsSync(path.join(dir, "packages"))) fs.renameSync(path.join(dir, "packages"), path.join(dir, "node_modules"));
	fs.mkdirSync(inside, { recursive: true });
	for (const p of LIBRARY) fs.renameSync(path.join(own, p), path.join(inside, p));
	const transforms = fs.readdirSync(dir).some(f => f.endsWith(".json") && fs.readFileSync(path.join(dir, f), "utf8").includes("rbxts-transformer-flamework"));
	if (transforms) {
		if (!fs.existsSync(flamework)) throw new Error("run `node oracle-flamework/setup.mjs` first");
		fs.symlinkSync(flamework, path.join(dir, "node_modules/rbxts-transformer-flamework"), "junction");
		// It makes its program with the TypeScript of the roblox-ts it finds in the project.
		fs.symlinkSync(path.join(oracle, "roblox-ts"), path.join(dir, "node_modules/roblox-ts"), "junction");
		// It remembers what it read, for as long as it is loaded.
		for (const f of Object.keys(load.cache)) if (f.includes("rbxts-transformer-flamework")) delete load.cache[f];
	}
	const given = path.join(here, name, "args.txt");
	let args = fs.existsSync(given) ? fs.readFileSync(given, "utf8") : "";
	for (const [file, text] of extra) if (file === "args.txt") args = text; else put(path.join(dir, file), text);
	const before = files(dir);
	const done = await rbxtsc(args.split(/\s+/).filter(a => a !== ""));
	const said = slashes(done.said.replace(/\x1b\[[0-9;]*m/g, "")).replaceAll(new RegExp(`${slashes(dir)}/`, "gi"), "");
	const wrong = new Set();
	const crashed = /^\s+at .*\(?(node:|file:|.*\.js:\d+)/m.test(said);
	if (crashed) wrong.add("crash");
	for (const [, at, line, code, why] of said.matchAll(/^(?:([^\s:]+):(\d+):\d+ - )?error (TS[ @/\w-]+): (.*(?:\n- .*|\nhttps.*|\nSuggestion: .*|\nFull path: .*)*)$/gm)) {
		const where = at === undefined ? "" : `${at}:${line}: `;
		// The reason is JavaScript's own.
		const told = why.replaceAll("\n", " ").replace(/^(Unable to read Rojo project "[^"]*"): .*/, "$1");
		wrong.add(`${where}${code.startsWith("TS ") ? told : code}`);
	}
	const warned = [];
	for (const [, at, line, why] of said.matchAll(/^(?:([^\s:]+):(\d+):\d+ - )?warning TS [@/\w-]+: (.*(?:\n(?!\s*$).*)*)$/gm)) {
		const told = why.replaceAll(/\s*\n/g, " ").replaceAll(`'${slashes(dir)}'`, "'.'");
		warned.push(`warns of ${at === undefined ? "" : `${at}:${line}: `}${told}\n`);
	}
	if (done.status !== 0 && wrong.size === 0) {
		// Why a file does not fit its schema is a library's to say, and the rest is laid out in lines.
		wrong.add(said.trim().replaceAll("\n", " ").replace(/^\[Flamework\]: (Malformed flamework\.json|Project was compiled on different version of Flamework).*/, "$1"));
	}
	const after = files(dir);
	const made = new Map([...after].filter(([f, text]) => before.get(f) !== text));
	// The separator of these paths is that of the machine.
	if (made.has("flamework.build")) made.set("flamework.build", made.get("flamework.build").replaceAll("\\\\", "/"));
	// Flamework writes its own files after roblox-ts has failed. Bloodmoon does not.
	if (wrong.size > 0) for (const f of made.keys()) if (/(^|\/)flamework(\.build$|\/)/.test(f)) made.delete(f);
	if (process.env.SAY) console.log(said);
	const removed = [...before.keys()].filter(f => !after.has(f)).map(f => `removed ${f}\n`);
	return { wrong: [...wrong].sort(), warned: warned.sort(), made, removed, said };
}
/** What goes in a list of files, each on lines of its own. */
const listed = text => (text === "" || text.endsWith("\n") ? text : `${text}\n`);
const is_library = f => /(^|\/)(RuntimeLib|Promise)\.luau?$/.test(f);

for (const name of fs.readdirSync(here)) {
	if (only !== undefined && only !== name) continue;
	const base = await build(name, []);
	if (base.wrong.length > 0) throw new Error(`${name}: ${base.said}`);
	fs.rmSync(path.join(here, name, "made"), { recursive: true, force: true });
	put(path.join(here, name, "files.txt"), [...base.made.keys()].map(f => `${f}\n`).join(""));
	for (const [f, text] of base.made) if (!is_library(f)) put(path.join(here, name, "made", f), text);

	const list = path.join(here, name, "cases.txt");
	if (!fs.existsSync(list)) continue;
	let out = "";
	const written = path.join(here, name, "cases.out.txt");
	const kept = new Map();
	if (some !== undefined && fs.existsSync(written)) {
		for (const one of fs.readFileSync(written, "utf8").split(/^=== /m).slice(1)) kept.set(one.slice(0, one.indexOf("\n") + 1), one);
	}
	for (const one of fs.readFileSync(list, "utf8").split(/^=== /m).slice(1)) {
		const [title, ...rest] = one.split(/^--- /m);
		if (kept.has(title) && !title.includes(some)) {
			out += `=== ${kept.get(title)}`;
			continue;
		}
		const extra = rest.map(f => [f.slice(0, f.indexOf("\n")), f.slice(f.indexOf("\n") + 1)]);
		const { wrong, warned, made, removed } = await build(name, extra);
		out += `=== ${title}`;
		if (wrong.length > 0) {
			out += wrong.map(w => `${w}\n`).join("");
			for (const f of made.keys()) if (!is_library(f)) out += `wrote ${f}\n`;
			out += removed.join("") + warned.filter(w => !base.warned.includes(w)).join("");
			continue;
		}
		out += "ok\n";
		for (const [f, text] of made) if (base.made.get(f) !== text) out += `--- ${f}\n${is_library(f) ? "" : listed(text)}`;
		out += removed.join("") + warned.filter(w => !base.warned.includes(w)).join("");
	}
	fs.writeFileSync(written, out);
}
process.chdir(os.tmpdir());
fs.rmSync(temp, { recursive: true, force: true });
