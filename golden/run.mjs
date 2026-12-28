// node golden/run.mjs [TEXT]
// Runs the fixtures whose name has TEXT, or all of them, twice: what roblox-ts makes of them
// in Lune, with roblox-ts's own RuntimeLib.luau, and the TypeScript itself as JavaScript.
// Both must print the same. `blood test` holds Bloodmoon to that Luau byte for byte, so this
// shows that what it prints also behaves; for a file with no `.luau`, its own output runs, and on
// GitHub, where there is no build of it, that file fails.
//
// `run/NAME.json` gives fixture NAME the names it declares, and calls what it exports: a list of
// `{ "given": { name: value }, "calls": [[export, ...arguments]] }`, each a run of its own. Or it
// says why the fixture cannot be compared: `{ "skip": "why" }`. In a run, `"differs": { line: why }`
// lets one line of the output, or the export of that name, differ, and `"without": "why"` says
// which calls were left out.
// `{ "$fn": [a, b] }` is a function that answers `a`, then `b`, then `a`, and prints its calls.
// With `"with": { name: value }` it holds values too, as a function of a namespace does.
// `{ "$later": true }` is one that keeps the functions it is given, and calls them when the file has
// ended. `{ "$throws": "why" }` is one that throws, `{ "$method": [a] }` one that takes a `self`.
// `{ "$iter": [v] }` is an iterable function and
// `{ "$gen": [v] }` a generator; `{ "$map": [[k, v]] }`, `{ "$set": [v] }` and `{ "$nil": true }`
// are what they say, as is `{ "$promise": v }`, already settled. In a function's or an iterable's
// list, `{ "$several": [a, b] }` is a `LuaTuple`. Give a map or a set one entry: Luau keeps no order.
// `{ "$class": [{ name: value }] }` is a class whose instances hold those; `"with"` gives it values of its
// own, and `"$fn"` answers when it is called without `new`. `{ "$keys": [[k, v]] }` is an object whose keys
// may be numbers. A call that begins with `{ "$this": v }` gives the function that `this`.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const here = import.meta.dirname;
const root = path.join(here, "..");
const include = path.join(root, "oracle/node_modules/roblox-ts/include");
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

/** Runs `source` as JavaScript and answers the lines it prints. */
async function runTypeScript(name, source, run) {
	const { outputText } = ts.transpileModule(source, {
		fileName: sourceOf(name),
		compilerOptions: {
			target: ts.ScriptTarget.ES2022,
			module: ts.ModuleKind.CommonJS,
			jsx: ts.JsxEmit.React,
			strict: true,
			experimentalDecorators: true,
		},
	});
	const lines = [];
	const context = vm.createContext({ __print: line => lines.push(line), __run: JSON.stringify(run), setTimeout });
	context.__main = prelude.runInContext(context);
	try {
		await vm.runInContext(`__main((exports, module) => {${outputText}\n})`, context, { filename: `${name}.js`, timeout: 5000 });
	} catch (e) {
		lines.push(`error: ${e.message}`);
	}
	await new Promise(done => setTimeout(done, 50));
	return lines;
}

// A fixture may leave a promise that fails alone, as Roblox does with no more than a warning.
process.on("unhandledRejection", () => {});

const text = process.argv[2] ?? "";
const names = fs.readdirSync(here).filter(f => /\.tsx?$/.test(f) && f.includes(text)).map(f => f.replace(/\.tsx?$/, ""));
const skipped = names.filter(name => settings(name).skip);
const ran = names.filter(name => !settings(name).skip);
const bare = process.env.GITHUB_ACTIONS ? ran.filter(name => !fs.existsSync(path.join(here, `${name}.luau`))) : [];
if (bare.length > 0) {
	for (const name of bare) console.log(`${name} has no expected file: run \`node golden/refresh.mjs ${name}\``);
	process.exit(1);
}
const jobs = ran.flatMap(name => settings(name).map(run => ({ name, run: { ...run, whole: whole(read(name)) }, luau: luauOf(name) })));

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-run-"));
let said;
let stopped;
try {
	const input = path.join(scratch, "jobs.json");
	const output = path.join(scratch, "lines.json");
	fs.writeFileSync(input, JSON.stringify(jobs));
	const done = spawnSync(lune(), ["run", path.join(here, "run/lune.luau"), input, output, include], { encoding: "utf8", timeout: 60000 });
	if (done.error) throw done.error;
	if (done.status !== 0) throw new Error(done.stdout + done.stderr);
	stopped = done.stderr;
	said = JSON.parse(fs.readFileSync(output, "utf8"));
} finally {
	fs.rmSync(scratch, { recursive: true });
}

let failed = 0;
let printed = 0;
for (const [i, { name, run }] of jobs.entries()) {
	const wanted = await runTypeScript(name, read(name), run);
	// Lune writes an empty list as `{}`.
	const made = Array.isArray(said[i]) ? said[i] : [];
	printed += wanted.length;
	const at = wanted.findIndex((line, j) => line !== made[j] && !run.differs?.[j + 1]);
	const where = at < 0 && made.length > wanted.length ? wanted.length : at;
	const missing = wanted.concat(made).find(line => line.startsWith("error: ") && /is not defined/.test(line));
	const same = Object.keys(run.differs ?? {}).filter(line => (+line ? wanted[line - 1] === made[line - 1] : false));
	if (same.length > 0) console.log(`${name}: line ${same.join(", ")} no longer differs`);
	if (where < 0 && !missing && same.length === 0) continue;
	failed++;
	if (where < 0 && !missing) continue;
	console.log(`${name}, run ${jobs.slice(0, i).filter(j => j.name === name).length + 1}, line ${where + 1}:`);
	if (missing) console.log(`  needs a name in run/${name}.json: ${missing}`);
	console.log(`  TypeScript: ${wanted[where] ?? "(nothing)"}\n  Luau:       ${made[where] ?? "(nothing)"}`);
}
console.log(`${jobs.length - failed} of ${jobs.length} runs of ${ran.length} fixtures print the same, ${printed} lines`);
if (stopped) console.log(`stopped by an error on both sides, or listed above:\n${stopped.trim()}`);
for (const { name, run } of jobs) {
	for (const [line, why] of Object.entries(run.differs ?? {})) console.log(`differs: ${name}, ${+line ? "line" : "export"} ${line}: ${why}`);
	if (run.without) console.log(`not run: ${name}: ${run.without}`);
}
for (const name of skipped) console.log(`not run: ${name}: ${settings(name).skip}`);
process.exitCode = failed > 0 ? 1 : 0;
