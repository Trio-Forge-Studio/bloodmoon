// node tests/scripts/projects.mjs [NAME [TEXT]]
// Rewrites what stock roblox-ts makes of the projects in tests/fixtures/projects. With TEXT, only what
// it makes of the cases of NAME whose titles have it, and of new ones. What is wrong with the types is what 7.1.2 says. With
// `typesVersions` in a package it is asked before roblox-ts, which reads other declarations: what 7.1.2 finds wrong is the answer.
//
// The names of files are in the order of Windows, so write it there: Linux has capitals first, and builds what Windows refuses for
// two names of one file (a script beside its declarations, with `allowJs`).
//
// NAME/project/        the project. `packages` stands for its `node_modules`.
// NAME/args.txt        what the command line says besides the folder
// NAME/env.txt         environment variables, a line `NAME=VALUE` for each. `dot-env` in the project
//                      stands for its `.env`
// NAME/project/links.txt  links to make, a line `PATH FOLDER` for each, both from the project's folder
// NAME/cases.txt       `=== a case`, then files that replace or join the project's: `--- PATH`
//                      A title that ends with `, on Windows` or `, on Linux` is for that system only, where
//                      roblox-ts answers otherwise than on the other one. Another system leaves its answer as it
//                      is. After that, `; missed: why` says that Bloodmoon does not take it yet, and roblox-ts does
// NAME/files.txt       written: every file there is after a build that was not there before
// NAME/made/           written: those files, but for the runtime library's
// NAME/cases.out.txt   written: for each case what is wrong, or `ok` and the files that differ,
//                      then `wrote PATH` after what is wrong and `removed PATH` for old files,
//                      and `warns of WHAT` for each warning the project itself does not give
import "../reference/typescript/on-six.mjs";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import Module, { createRequire } from "node:module";
import { spawnSync } from "node:child_process";
import { errorsOf } from "../reference/typescript/judge.mjs";
import { isIterable, iterable } from "../reference/typescript/library.mjs";
import { translated } from "../reference/typescript/settings.mjs";
import { casesOf, hasVersions, lay, projects } from "./laid.mjs";

const here = path.join(import.meta.dirname, "../fixtures/projects");
const oracle = path.join(import.meta.dirname, "../reference/roblox-ts/node_modules");
const cli = path.join(oracle, "roblox-ts/out/CLI/cli.js");
const [, , only, some] = process.argv;
const temp = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-projects-")));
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
/** For SEVEN: 7.1.2 finds nothing wrong. */
const NONE = path.join(temp, "none.json");
fs.writeFileSync(NONE, JSON.stringify({ "*": [] }));
const isSix = load("typescript").version.startsWith("6.");
const five = isSix ? createRequire(path.join(import.meta.dirname, "../reference/typescript/setup.mjs"))("typescript-5") : undefined;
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

const seventh = path.join(import.meta.dirname, "../reference/typescript");
/** The output of a script, which the changes made here to TypeScript and to `process` do not reach. */
const run = (...args) => spawnSync(process.execPath, args, { encoding: "utf8", env: { ...process.env, NODE_OPTIONS: "" }, maxBuffer: 1 << 28 }).stdout;

/** The settings files that the one at `config` refers to, and those they do, the first needed first, with itself. */
function chain(config, seen = new Set()) {
	if (seen.has(config)) return [];
	seen.add(config);
	const at = to => (to.endsWith(".json") ? to : path.join(to, "tsconfig.json"));
	const others = five.readConfigFile(config, five.sys.readFile).config.references ?? [];
	return [...others.flatMap(r => chain(at(path.resolve(path.dirname(config), r.path)), seen)), config];
}

/**
 * What 7.1.2 finds wrong in a project and in those it refers to, `{ "src/a.ts": [error, ...] }`, sources of packages included. It builds
 * a copy of all of them, each with its own settings, as it reads their declarations.
 */
function buildSeven(configs) {
	const copy = path.join(temp, "seven");
	fs.cpSync(dir, copy, { recursive: true, verbatimSymlinks: true });
	// On Windows a link is copied as the folder it leads to.
	for (const l of fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter(l => l.isSymbolicLink())) {
		const at = path.join(l.parentPath, l.name);
		const to = path.relative(dir, fs.realpathSync(at));
		if (to.startsWith("..") || path.isAbsolute(to)) continue;
		const again = path.join(copy, path.relative(dir, at));
		fs.rmSync(again, { recursive: true, force: true });
		fs.symlinkSync(path.join(copy, to), again, "junction");
	}
	const told = configs.map(config => {
		const { composite, declaration } = five.getParsedCommandLineOfConfigFile(config, {}, { ...five.sys, onUnRecoverableConfigFileDiagnostic() {} }).options;
		const json = JSON.parse(translated(five, config).json);
		const references = five.readConfigFile(config, five.sys.readFile).config.references;
		return [path.join(copy, path.relative(dir, config)), JSON.stringify({ ...json, compilerOptions: { ...json.compilerOptions, composite, declaration, skipLibCheck: true }, references })];
	});
	for (const [file, text] of told) fs.writeFileSync(file, text);
	const library = path.join(copy, "node_modules/@rbxts/compiler-types/types/Iterable.d.ts");
	if (isIterable(library) && fs.existsSync(library)) fs.writeFileSync(library, iterable(library));
	const said = run(path.join(seventh, "node_modules/typescript-7/bin/tsc"), "-b", path.join(copy, path.relative(dir, configs.at(-1))), "--pretty", "false");
	const wrong = {};
	// The lines under the first tell why.
	for (const [, at, line, column, code, text] of said.replaceAll("\r\n", "\n").matchAll(/^(\S+)\((\d+),(\d+)\): error (TS\d+): (.*(?:\n +.*)*)/gm)) {
		const file = path.resolve(dir, at);
		const before = fs.readFileSync(file, "utf8").split("\n").slice(0, line - 1);
		const start = before.reduce((n, l) => n + l.length + 1, 0) + +column - 1;
		const all = (wrong[slashes(path.relative(copy, file))] ??= []);
		// A file that two of them have is told of twice.
		if (!all.some(e => e.start === start && e.code === code)) all.push({ start, length: 1, code, text, line });
	}
	fs.rmSync(copy, { recursive: true, force: true });
	return wrong;
}

/** What TypeScript 7.1.2 finds wrong in a project with `typesVersions` in a package, and in those it refers to. */
function askSeven() {
	const configs = chain(path.join(dir, "tsconfig.json"));
	if (configs.length > 1) return new Set(Object.entries(buildSeven(configs)).flatMap(([at, all]) => all.map(e => `${at}:${e.line}: ${e.code}`)));
	const wrong = [...run(path.join(seventh, "types.mjs"), "--errors", configs[0]).matchAll(/^(\S+):(\d+):\d+ error (TS\d+): /gm)].map(m => m.slice(1));
	return new Set(wrong.map(([at, line, code]) => `${at}:${line}: ${code}`));
}

/** Whether the settings at `config` can be read. */
function isReadable(config) {
	try {
		return fs.existsSync(config) && translated(five, config) !== undefined;
	} catch {
		return false;
	}
}

/** Whether a package brings sources that TypeScript compiles with the project. `types.mjs` does not tell what is wrong in those. */
const hasSources = () =>
	fs.globSync("node_modules/**/*.{ts,tsx,mts,cts}", { cwd: dir, exclude: f => /^node_modules[\\/]@rbxts[\\/](compiler-)?types$/.test(f) }).some(f => !/\.d\.[cm]?ts$/.test(f));

let asked = 0;
/** The file for SEVEN of the project of `config` and of those it refers to, or nothing when the settings cannot be read. */
async function knownOf(config, about) {
	const configs = isReadable(config) ? chain(config) : [];
	// Where one of them is not there, or has no settings that can be read, stock says so.
	// What is kept names the files with their folder, which is another one in each run.
	if (configs.length === 0 || !configs.every(isReadable) || (configs.length === 1 && !hasSources())) {
		return errorsOf(config, `${path.resolve(config)}\0${about}`).catch(error => {
			if (!/stack overflow|nil pointer/.test(error.message)) throw error;
			console.log("TypeScript 7.1.2 stops here, so 6.0.3 says what is wrong");
		});
	}
	// stock.cjs remembers what is in a file by its name.
	const file = path.join(temp, `errors-${asked++}.json`);
	fs.writeFileSync(file, JSON.stringify({ "*": [], ...buildSeven(configs) }));
	return file;
}

// Where the declarations of Roblox wait between two projects.
const own = path.join(temp, "own");
fs.mkdirSync(own);

/** Builds the project with `extra` files over it. Answers what is wrong, and the files made. */
async function build(name, extra) {
	const { args, env, other, hasFlamework } = lay(dir, own, name, extra);
	// It remembers what it read, for as long as it is loaded.
	if (hasFlamework) for (const f of Object.keys(load.cache)) if (f.includes("rbxts-transformer-flamework")) delete load.cache[f];
	const variables = env.split("\n").filter(line => line !== "").map(line => [line.slice(0, line.indexOf("=")), line.slice(line.indexOf("=") + 1)]);
	if (other.length > 0) {
		// They remember what they read as well, `package.json` included.
		for (const f of Object.keys(load.cache)) if (/rbxts-transform-|git-repo-info|dotenv/.test(f) || f.endsWith(`${path.sep}package.json`)) delete load.cache[f];
		globalThis.Date = Then;
	}
	const isVersioned = isSix && hasVersions(dir);
	const refused = isVersioned ? askSeven() : new Set();
	if (refused.size > 0) {
		globalThis.Date = realDate;
		return { wrong: [...refused], warned: [], made: new Map(), removed: [], said: [...refused].join("\n") };
	}
	// `.env` ends up there too, and nothing of this machine's may count.
	const around = { ...process.env };
	delete process.env.NODE_ENV;
	for (const [k, v] of variables) process.env[k] = v;
	const before = files(dir);
	// What is wrong with the types is what 7.1.2 says. Where it cannot read the settings, 6.0.3 is left to say so.
	const named = args.findIndex(a => /^(-p|--project)$/.test(a));
	const config = path.resolve(dir, named < 0 ? "" : args[named + 1]);
	const known = !isSix ? undefined : isVersioned ? NONE : await knownOf(config.endsWith(".json") ? config : path.join(config, "tsconfig.json"), `${name}\0${JSON.stringify(extra)}`);
	if (known) process.env.SEVEN = known;
	// Bloodmoon takes `@ts-ignore` and `@ts-expect-error` by itself, roblox-ts where it is told to. Both refuse `@ts-nocheck`.
	const isUnchecked = [...before.values()].some(text => text.includes("@ts-nocheck"));
	const done = await rbxtsc(isUnchecked ? args : [...args, "--allowCommentDirectives"]);
	delete process.env.SEVEN;
	globalThis.Date = realDate;
	for (const k of Object.keys(process.env)) delete process.env[k];
	Object.assign(process.env, around);
	// What Bloodmoon says of `@ts-nocheck` speaks of that comment alone.
	const theirs = "Usage of `@ts-ignore`, `@ts-expect-error`, and `@ts-nocheck` are not supported!";
	const said = slashes(done.said.replace(/\x1b\[[0-9;]*m/g, "")).replaceAll(new RegExp(`${slashes(dir)}/`, "gi"), "").replaceAll(theirs, "Usage of `@ts-nocheck` is not supported!");
	const wrong = new Set();
	const crashed = /^\s+at .*\(?(node:|file:|.*\.js:\d+)/m.test(said);
	if (crashed) wrong.add("crash");
	for (const [, at, line, code, why] of said.matchAll(/^(?:([^\s:]+):(\d+):\d+ - )?error (TS[ @/\w-]+): (.*(?:\n- .*|\nhttps.*|\nSuggestion: .*|\nFull path: .*|\n(?:Check the package main|Packages are expected|Package declarations|roblox-ts thinks|The path from node_modules) .*)*)$/gm)) {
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
	if (other.length > 0 && done.status !== 0 && wrong.size === 0) {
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
/** The system a case is for, or undefined. */
const systemOf = title => /, on (Windows|Linux)(?=$|;)/m.exec(title)?.[1];
const system = { win32: "Windows", linux: "Linux" }[process.platform];
const is_library = f => /(^|\/)(RuntimeLib|Promise)\.luau?$/.test(f);

for (const name of projects()) {
	if (only !== undefined && only !== name) continue;
	const base = await build(name, []);
	if (base.wrong.length > 0) throw new Error(`${name}: ${base.said}`);
	fs.rmSync(path.join(here, name, "made"), { recursive: true, force: true });
	put(path.join(here, name, "files.txt"), [...base.made.keys()].map(f => `${f}\n`).join(""));
	for (const [f, text] of base.made) if (!is_library(f)) put(path.join(here, name, "made", f), text);

	const cases = casesOf(name);
	if (cases.length === 0) continue;
	let out = "";
	const written = path.join(here, name, "cases.out.txt");
	const kept = new Map();
	if (fs.existsSync(written)) {
		for (const one of fs.readFileSync(written, "utf8").split(/^=== /m).slice(1)) kept.set(one.slice(0, one.indexOf("\n") + 1), one);
	}
	for (const [title, extra] of cases) {
		const isElsewhere = systemOf(title) !== undefined && systemOf(title) !== system;
		if (isElsewhere && !kept.has(title)) console.log(`${name} still needs the answer of ${systemOf(title)}: ${title.trim()}`);
		if (isElsewhere || (some !== undefined && kept.has(title) && !title.includes(some))) {
			out += `=== ${kept.get(title) ?? title}`;
			continue;
		}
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
