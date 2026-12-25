// node golden/projects.mjs [NAME [TEXT]]
// Rewrites what stock roblox-ts makes of the projects in golden/projects. With TEXT, only what
// it makes of the cases of NAME whose titles have it, and of new ones.
//
// NAME/project/        the project. `packages` stands for its `node_modules`.
// NAME/args.txt        what the command line says besides the folder
// NAME/env.txt         environment variables, a line `NAME=VALUE` for each. `dot-env` in the project
//                      stands for its `.env`
// NAME/project/links.txt  links to make, a line `PATH FOLDER` for each, both from the project's folder
// NAME/cases.txt       `=== a case`, then files that replace or join the project's: `--- PATH`
// NAME/files.txt       written: every file there is after a build that was not there before
// NAME/made/           written: those files, but for the runtime library's
// NAME/cases.out.txt   written: for each case what is wrong, or `ok` and the files that differ,
//                      then `wrote PATH` after what is wrong and `removed PATH` for old files,
//                      and `warns of WHAT` for each warning the project itself does not give
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import Module, { createRequire } from "node:module";

const here = path.join(import.meta.dirname, "projects");
const oracle = path.join(import.meta.dirname, "../oracle/node_modules");
const cli = path.join(oracle, "roblox-ts/out/CLI/cli.js");
const flamework = path.join(import.meta.dirname, "../oracle-flamework/node_modules/rbxts-transformer-flamework");
const others = path.join(import.meta.dirname, "../oracle-transformers/node_modules");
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
		if (e.isFile() && !name.startsWith("node_modules/")) out.set(name, fs.readFileSync(file, "utf8"));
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

// The transformers bring other versions of TypeScript, whose nodes have other numbers.
const { _resolveFilename } = Module;
Module._resolveFilename = function (name, parent, ...rest) {
	const ours = name === "typescript" && /[\\/]rbxts-transform-\w+[\\/]/.test(parent?.filename ?? "");
	return ours ? load.resolve(name) : _resolveFilename.call(this, name, parent, ...rest);
};

// What they write of the time has to be the same tomorrow. `projects_tests.blood` has it too.
const realDate = Date;
const NOW = 1706933106789;
class Then extends Date {
	constructor(...given) {
		super(...(given.length === 0 ? [NOW] : given));
	}
	static now() {
		return NOW;
	}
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
	const configs = () => fs.readdirSync(dir).filter(f => f.endsWith(".json")).map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
	if (configs().includes("rbxts-transformer-flamework") || extra.some(([, text]) => text.includes("rbxts-transformer-flamework"))) {
		if (!fs.existsSync(flamework)) throw new Error("run `node oracle-flamework/setup.mjs` first");
		fs.symlinkSync(flamework, path.join(dir, "node_modules/rbxts-transformer-flamework"), "junction");
		// It makes its program with the TypeScript of the roblox-ts it finds in the project.
		fs.symlinkSync(path.join(oracle, "roblox-ts"), path.join(dir, "node_modules/roblox-ts"), "junction");
		// It remembers what it read, for as long as it is loaded.
		for (const f of Object.keys(load.cache)) if (f.includes("rbxts-transformer-flamework")) delete load.cache[f];
	}
	// Git does not keep a folder of its own name, and a file of the other could be a real one.
	for (const own of ["git", "env"]) {
		if (fs.existsSync(path.join(dir, `dot-${own}`))) fs.renameSync(path.join(dir, `dot-${own}`), path.join(dir, `.${own}`));
	}
	const read = file => (fs.existsSync(path.join(here, name, file)) ? fs.readFileSync(path.join(here, name, file), "utf8") : "");
	let args = read("args.txt");
	let env = read("env.txt");
	for (const [file, text] of extra) {
		if (file === "args.txt") args = text;
		else if (file === "env.txt") env = text;
		else put(path.join(dir, file), text);
	}
	const links = path.join(dir, "links.txt");
	if (fs.existsSync(links)) {
		for (const line of fs.readFileSync(links, "utf8").split("\n").filter(line => line !== "")) {
			const [at, to] = line.split(" ");
			fs.mkdirSync(path.dirname(path.join(dir, at)), { recursive: true });
			fs.symlinkSync(path.join(dir, to), path.join(dir, at), "junction");
		}
		fs.rmSync(links);
	}
	const variables = env.split("\n").filter(line => line !== "").map(line => [line.slice(0, line.indexOf("=")), line.slice(line.indexOf("=") + 1)]);
	const other = configs().match(/rbxts-transform-(?:debug|env)\b/g);
	for (const one of new Set(other)) {
		if (!fs.existsSync(path.join(others, one))) throw new Error("run `node oracle-transformers/setup.mjs` first");
		// What it declares is in the project, for `blood test` too.
		fs.symlinkSync(path.join(others, one, "out"), path.join(dir, "node_modules", one, "out"), "junction");
	}
	if (other !== null) {
		// They remember what they read as well, `package.json` included.
		for (const f of Object.keys(load.cache)) if (/rbxts-transform-|git-repo-info|dotenv/.test(f) || f.endsWith(`${path.sep}package.json`)) delete load.cache[f];
		globalThis.Date = Then;
	}
	// `.env` ends up there too, and nothing of this machine's may count.
	const around = { ...process.env };
	delete process.env.NODE_ENV;
	for (const [k, v] of variables) process.env[k] = v;
	const before = files(dir);
	const done = await rbxtsc(args.split(/\s+/).filter(a => a !== ""));
	globalThis.Date = realDate;
	for (const k of Object.keys(process.env)) delete process.env[k];
	Object.assign(process.env, around);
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
	const thrown = said.match(/^\[rbxts-transform-\w+\] macro error ([^\s:]+):(\d+) - (.*)$/m);
	if (other !== null && done.status !== 0 && wrong.size === 0) {
		// What these refuse, they throw.
		wrong.add(thrown === null ? "crash" : `${thrown[1]}:${thrown[2]}: ${thrown[3]}`);
	}
	if (done.status !== 0 && wrong.size === 0) {
		// Why a file does not fit its schema is a library's to say, and the rest is laid out in lines.
		wrong.add(said.trim().replaceAll("\n", " ").replace(/^\[Flamework\]: (Malformed flamework\.json|Project was compiled on different version of Flamework).*/, "$1"));
	}
	const after = files(dir);
	// What it keeps of a build for the next one is not Bloodmoon's to write.
	const made = new Map([...after].filter(([f, text]) => before.get(f) !== text && !f.endsWith(".tsbuildinfo")));
	// The separator of these paths is that of the machine.
	if (made.has("flamework.build")) made.set("flamework.build", made.get("flamework.build").replaceAll("\\\\", "/"));
	// Flamework writes its own files after roblox-ts has failed. Bloodmoon does not.
	if (wrong.size > 0) for (const f of made.keys()) if (/(^|\/)flamework(\.build$|\/)/.test(f)) made.delete(f);
	if (process.env.SAY) console.log(said);
	const removed = [...before.keys()].filter(f => !after.has(f)).map(f => `removed ${f}\n`);
	return { wrong: [...wrong], warned: warned.sort(), made, removed, said };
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
