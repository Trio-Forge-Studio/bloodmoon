// node golden/run.mjs [--every] [TEXT]
// Runs the fixtures whose name has TEXT, or all of them, twice: what roblox-ts makes of them
// in Lune, with the runtime library of `runtime/`, and the TypeScript itself as JavaScript.
// Both must print the same, in every letter: nothing is taken out of a line before that. `--every` shows each line
// that differs, and not only the first of a run. `blood test` holds Bloodmoon to that Luau byte for byte, so this
// shows that what it prints also behaves; for a file with no `.luau`, its own output runs, and on
// GitHub, where there is no build of it, that file fails.
//
// A fixture that `ours.txt` lists has Bloodmoon's own Luau as its expected file. Nobody else says that it is
// right, so it has to print what JavaScript prints, by TypeScript 7.1.2 and not by that of roblox-ts, and its runs have to come to every place where it differs from
// what stock makes of it. Whether stock's Luau prints the same is said too: then the change repairs nothing.
//
// `run/NAME.json` gives fixture NAME the names it declares, and calls what it exports: a list of
// `{ "given": { name: value }, "calls": [[export, ...arguments]] }`, each a run of its own. Or it
// says why the fixture cannot be compared: `{ "skip": "why" }`. In a run, `"differs": { line: why }`
// lets one line of the output, or the export of that name, differ: the reason begins with a name of
// `docs/differences.md`. With `undefined-is-absent` and `no-holes` only what is `undefined` may. And `"without": "why"` says
// which calls were left out. `"exports": false` lists only what the calls print, for a run in which a line too
// many would move the exports too; another run of the fixture lists them.
// `{ "$fn": [a, b] }` is a function that answers `a`, then `b`, then `a`, and prints its calls.
// With `"with": { name: value }` it holds values too, as a function of a namespace does.
// `{ "$later": true }` is one that keeps the functions it is given, and calls them when the file has
// ended. `{ "$throws": "why" }` is one that throws, `{ "$method": [a] }` one that takes a `self`.
// `{ "$iter": [v] }` is an iterable function and
// `{ "$gen": [v] }` a generator; `{ "$map": [[k, v]] }`, `{ "$set": [v] }` and `{ "$nil": true }`
// are what they say, as is `{ "$promise": v }`, already settled. In a function's or an iterable's
// list, `{ "$several": [a, b] }` is a `LuaTuple`. Give a map or a set one entry: Luau keeps no order.
// `"roblox": { "game": [[path, ...instances]] }` gives a run a Roblox with those instances in it: `run/roblox.js` for
// JavaScript, and for Luau the one of `bloodmoon test`. `"fires": [[path, event, ...arguments]]` fires events when the
// file has ended, and `"seconds": 2` lets time pass then. `"arrives": [[class, event, ...arguments]]`
// fires an event of the last instance of that class, each time the file waits for nothing else. `"services": { name: value }` stands for services neither has. There a value can be `{ "$new": ["Vector3", 1, 2, 3] }`,
// `{ "$enum": ["KeyCode", "A"] }`, `{ "$at": "Workspace.Door" }`, or `{ "$instance": "Part", "Name": "Door",
// "$children": [...], "$attributes": {...}, "$tags": [...] }`, where `{ "$child": name }` is a child of it.
// `{ "$class": [{ name: value }] }` is a class whose instances hold those; `"with"` gives it values of its
// own, and `"$fn"` answers when it is called without `new`. `{ "$keys": [[k, v]] }` is an object whose keys
// may be numbers. A call that begins with `{ "$this": v }` gives the function that `this`.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { listed, marked, places, reasons, stockOf } from "./ours.mjs";
import { give } from "./run/library.mjs";

const here = import.meta.dirname;
const root = path.join(here, "..");
const include = path.join(root, "runtime");
const ts = createRequire(path.join(root, "oracle/node_modules/roblox-ts/package.json"))("typescript");
const settings = name => {
	const file = path.join(here, "run", `${name}.json`);
	return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : [{}];
};

/** Rokit only offers a tool where a manifest names it, so look for the newest it holds. */
function lune() {
	if (process.env.LUNE) return process.env.LUNE;
	const store = path.join(os.homedir(), ".rokit/tool-storage/lune-org/lune");
	if (!fs.existsSync(store)) return "lune";
	const newest = fs.readdirSync(store).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).at(-1);
	return path.join(store, newest, process.platform === "win32" ? "lune.exe" : "lune");
}

const sourceOf = name => (fs.existsSync(path.join(here, `${name}.tsx`)) ? `${name}.tsx` : `${name}.ts`);
const read = name => fs.readFileSync(path.join(here, sourceOf(name)), "utf8");
/** Whether what a file exports is one value, by `export =`. */
const whole = source => /^export\s*=/m.test(source);

/** The Luau of a fixture: the expected file, or what Bloodmoon makes of it. */
function luauOf(name) {
	const golden = path.join(here, `${name}.luau`);
	if (fs.existsSync(golden)) return fs.readFileSync(golden, "utf8");
	const exe = process.env.BLOODMOON ?? path.join(root, "bloodmoon.exe");
	const done = spawnSync(exe, ["--project", "oracle", `golden/${sourceOf(name)}`], { cwd: root, encoding: "utf8" });
	if (done.status !== 0) throw new Error(done.stderr);
	return done.stdout;
}

const prelude = new vm.Script(fs.readFileSync(path.join(here, "run/prelude.js"), "utf8"), { filename: "prelude.js" });

/** Whether a file waits outside of every function, for which what runs it has to be `async`. */
function waits(name, source) {
	const find = node => !ts.isFunctionLike(node) && !ts.isClassStaticBlockDeclaration(node)
		&& (ts.isAwaitExpression(node) || (ts.isForOfStatement(node) && node.awaitModifier !== undefined) || ts.forEachChild(node, child => find(child) || undefined) === true);
	return find(ts.createSourceFile(sourceOf(name), source, ts.ScriptTarget.ES2022));
}

/**
 * The JavaScript that TypeScript 7.1.2 makes of a fixture with Luau of our own. That version says what a program means, and
 * the one of roblox-ts, which is older, may read it otherwise. Needs `node oracle-7/setup.mjs`.
 */
function bySeven(name, source) {
	const tsc = path.join(root, "oracle-7/node_modules/typescript-7/bin/tsc");
	if (!fs.existsSync(tsc)) throw new Error(`${name} has Luau of our own, and runs as TypeScript 7.1.2 has it: run \`node oracle-7/setup.mjs\` first`);
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-seven-"));
	try {
		const file = path.join(dir, sourceOf(name));
		fs.writeFileSync(file, source);
		const done = spawnSync(process.execPath, [tsc, "--ignoreConfig", "--noCheck", "--target", "es2022", "--module", "commonjs", "--jsx", "react", "--experimentalDecorators", "--outDir", path.join(dir, "out"), file], { encoding: "utf8", timeout: 60000 });
		const made = path.join(dir, "out", `${name}.js`);
		if (done.error || done.status !== 0 || !fs.existsSync(made)) throw done.error ?? new Error(`${name}: ${done.stdout}${done.stderr}`);
		return fs.readFileSync(made, "utf8");
	} finally {
		fs.rmSync(dir, { recursive: true });
	}
}

/** Runs `source` as JavaScript and answers the lines it prints. */
async function runTypeScript(name, source, run) {
	const outputText = own.has(name) ? bySeven(name, source) : ts.transpileModule(source, {
		fileName: sourceOf(name),
		compilerOptions: {
			target: ts.ScriptTarget.ES2022,
			module: ts.ModuleKind.CommonJS,
			jsx: ts.JsxEmit.React,
			strict: true,
			experimentalDecorators: true,
		},
	}).outputText;
	const lines = [];
	const context = vm.createContext({ __print: line => lines.push(line), __run: JSON.stringify(run), setTimeout });
	give(context, run);
	context.__main = prelude.runInContext(context);
	try {
		await vm.runInContext(`__main(${waits(name, source) ? "async " : ""}(exports, module) => {${outputText}\n})`, context, { filename: `${name}.js`, timeout: 5000 });
	} catch (e) {
		lines.push(`error: ${e.message}`);
	}
	await new Promise(done => setTimeout(done, 50));
	return lines;
}

// A promise that fails, and that nothing takes, is no more than a warning in Roblox, and the end of a program in Node.
process.on("unhandledRejection", e => console.log(`a promise fails and nothing takes it: ${e}`));

const every = process.argv.includes("--every");
const text = process.argv.slice(2).find(arg => arg !== "--every") ?? "";
const names = fs.readdirSync(here).filter(f => /\.tsx?$/.test(f) && f.includes(text)).map(f => f.replace(/\.tsx?$/, ""));
const skipped = names.filter(name => settings(name).skip);
const own = new Set([...reasons().keys()].map(f => path.parse(f).name));
const unproved = [...listed(), ...skipped.filter(name => own.has(name)).map(name => `${name} has Luau of our own, so it has to run, and golden/run/${name}.json skips it`)];
for (const line of unproved) console.log(line);
const ran = names.filter(name => !settings(name).skip);
const bare = process.env.GITHUB_ACTIONS ? ran.filter(name => !fs.existsSync(path.join(here, `${name}.luau`))) : [];
if (bare.length > 0) {
	for (const name of bare) console.log(`${name} has no expected file: run \`node golden/refresh.mjs ${name}\``);
	process.exit(1);
}
const jobs = ran.flatMap(name => settings(name).map(run => ({ name, run: { ...run, whole: whole(read(name)) }, luau: luauOf(name) })));
// Luau of our own runs once more, with a call at each place where it differs from stock's, and stock's runs too.
const proved = unproved.length === 0 ? ran.filter(name => own.has(name)) : [];
const differing = new Map(proved.map(name => [name, places(fs.readFileSync(stockOf(name), "utf8"), luauOf(name))]));
const withCalls = proved.length > 0 ? marked(lune(), proved.map(name => ({ luau: luauOf(name), places: differing.get(name) }))) : [];
const extra = proved.flatMap((name, i) => jobs.filter(job => job.name === name).flatMap(job => [
	{ ...job, luau: withCalls[i], run: { ...job.run, given: { ...job.run.given, __ran: { $fn: [] } } } },
	{ ...job, luau: fs.readFileSync(stockOf(name), "utf8") },
]));

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-run-"));
let said;
try {
	const input = path.join(scratch, "jobs.json");
	const output = path.join(scratch, "lines.json");
	fs.writeFileSync(input, JSON.stringify([...jobs, ...extra]));
	const done = spawnSync(lune(), ["run", path.join(here, "run/lune.luau"), input, output, include], { encoding: "utf8", timeout: 60000, env: { ...process.env, LUNE_LUAU_JIT: "false" } });
	if (done.error) throw done.error;
	if (done.status !== 0) throw new Error(done.stdout + done.stderr);
	said = JSON.parse(fs.readFileSync(output, "utf8"));
} finally {
	fs.rmSync(scratch, { recursive: true });
}

/**
 * Whether a line may be as it is: `line` is JavaScript's, `made` Luau's and `why` the reason for a difference, each of
 * them maybe not there. `prelude.js` marks fields that are `undefined`, which a table of Luau cannot have. Where only
 * they differ, the reason has to say so, and where it says so, nothing else may differ.
 */
function allowed(line, made, why) {
	if (plain(line) === made) return true;
	const bare = line?.replace(/\uE000[^\uE001]*\uE001/g, "").replace(/\b(class|function)\{\}/g, "$1");
	const absent = /^(undefined-is-absent|no-holes)\b/.test(why ?? "");
	return bare === made ? absent : why !== undefined && !(absent && line?.includes("\uE000"));
}
const plain = line => line?.replace(/\uE000( and )?/g, (_, and, at) => (and && !/\{$/.test(line.slice(0, at)) ? ", " : "")).replaceAll("\uE001", "");

let failed = 0;
let printed = 0;
const stopped = [];
for (const [i, { name, run }] of jobs.entries()) {
	// Lune writes an empty list as `{}`.
	const all = [await runTypeScript(name, read(name), run), Array.isArray(said[i]) ? said[i] : []];
	const why = run.differs ?? {};
	// An export that is listed is compared by its name, since only one of the two may have it.
	const exported = Object.keys(why).filter(line => !+line);
	const [wanted, made] = all.map(lines => lines.filter(line => !exported.some(e => line.startsWith(`export ${e}: `))));
	const named = e => all.map(lines => lines.find(line => line.startsWith(`export ${e}: `)));
	const pairs = new Map([...Array(Math.max(wanted.length, made.length)).keys()].map(j => [String(j + 1), [wanted[j], made[j]]]).concat(exported.map(e => [e, named(e)])));
	printed += wanted.length;
	const end = wanted.find(line => line.startsWith("error: "));
	if (end) stopped.push(`${name}: ${end}`);
	const wrong = [...pairs].filter(([at, [line, luau]]) => !allowed(line, luau, why[at]));
	const missing = all.flat().find(line => line.startsWith("error: ") && /is not defined/.test(line));
	const same = Object.keys(why).filter(at => plain(pairs.get(at)?.[0]) === pairs.get(at)?.[1]);
	if (same.length > 0) console.log(`${name}: ${same.join(", ")} no longer differs`);
	if (wrong.length === 0 && !missing && same.length === 0) continue;
	failed++;
	if (wrong.length === 0 && !missing) continue;
	console.log(`${name}, run ${jobs.slice(0, i).filter(j => j.name === name).length + 1}:`);
	if (missing) console.log(`  needs a name in run/${name}.json: ${missing}`);
	for (const [at, [line, luau]] of every ? wrong : wrong.slice(0, 1)) console.log(`  ${+at ? "line" : "export"} ${at}\n    TypeScript: ${plain(line) ?? "(nothing)"}\n    Luau:       ${luau ?? "(nothing)"}`);
}
console.log(`${jobs.length - failed} of ${jobs.length} runs of ${ran.length} fixtures print the same, ${printed} lines`);
for (const name of proved) {
	const runs = extra.flatMap((job, i) => (job.name === name ? [Array.isArray(said[jobs.length + i]) ? said[jobs.length + i] : []] : []));
	const came = new Set(runs.filter((_, i) => i % 2 === 0).flat().map(line => /^__ran\((\d+)\)$/.exec(line)?.[1]));
	const lines = luauOf(name).split("\n");
	const missed = differing.get(name).filter(line => !came.has(String(line)));
	for (const line of missed) console.log(`${name}: no run comes to line ${line} of golden/${name}.luau, where it differs from stock's: ${lines[line - 1].trim()}`);
	if (missed.length > 0) unproved.push(name);
	const before = jobs.flatMap((job, i) => (job.name === name ? [Array.isArray(said[i]) ? said[i] : []] : []));
	if (before.every(made => made.length === 0)) {
		console.log(`${name} has Luau of our own and prints nothing: give it calls in golden/run/${name}.json`);
		unproved.push(name);
	}
	const repairs = before.some((made, i) => JSON.stringify(made) !== JSON.stringify(runs[2 * i + 1]));
	console.log(`our own Luau: ${name}, ${differing.get(name).length} places, stock's ${repairs ? "prints something else" : "prints the same, so this repairs nothing"}`);
}
for (const line of new Set(stopped)) console.log(`stops before its end in JavaScript too, so nothing below that runs: ${line}`);
for (const { name, run } of jobs) {
	for (const [line, why] of Object.entries(run.differs ?? {})) console.log(`differs: ${name}, ${+line ? "line" : "export"} ${line}: ${why}`);
	if (run.without) console.log(`not run: ${name}: ${run.without}`);
}
for (const name of skipped) console.log(`not run: ${name}: ${settings(name).skip}`);
process.exitCode = failed > 0 || unproved.length > 0 ? 1 : 0;
