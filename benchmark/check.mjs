// node benchmark/check.mjs [--bloodmoon PATH] [--variants plain,flamework-v1] [--cores 1,4] [--keep] [--ours] [-- OPTION...]
//
// Compiles the small benchmark game, plain and with Flamework 1.3.2, with a Bloodmoon binary,
// and compares what it writes with what stock roblox-ts 3.0.0-dev-d850993 writes, byte for byte. The library in
// `include/` has to be ours, `runtime/`. Each is built with each number of `--cores`, as how many Bloodmoon takes by itself
// depends on the system.
// Both get each OPTION too: `-- --no-optimizedLoops`. It times nothing. Exit 0 when every file is the same, 1 otherwise.
// A file that `tests/fixtures/ours/benchmark.txt` lists has to be what `tests/fixtures/ours/benchmark/` keeps of it, and not stock's.
// `--ours` writes those anew.
// Then it generates the medium game, whose files the small one lacks, and looks that each import between them leads to a file. That builds nothing.
//
// The binary: `--bloodmoon PATH`, else $BLOODMOON, else `bloodmoon.exe` or `bloodmoon` at the top of
// the checkout, else `bloodmoon` on the PATH.
//
// Everything it keeps is in one folder per machine, shared by every checkout: $BLOODMOON_BENCH_CACHE,
// else %LOCALAPPDATA%\bloodmoon-benchmark on Windows and ~/.cache/bloodmoon-benchmark elsewhere.
//
// - `stacks/`: the packages of benchmark/stacks/ts5-dev, installed once for each lockfile.
// - `reference/`: stock's output for each variant, made again when the game, the assembly or the
//   packages change (a hash of all three names it). Making it takes about a minute.
// - `work/`: a project folder for each run, its packages hard-linked, deleted afterwards.
//
// After the first run, a check is the time of four Bloodmoon builds and a few hundred small files.
import "../tests/reference/typescript/on-six.mjs";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { version } from "../tests/reference/typescript/judge.mjs";
import { BENCH, GAME, assemble, writeSource } from "./lib/assemble.mjs";
import { lost } from "./lib/graph.mjs";
import { generate } from "./generator/generate.mjs";
import { keepLatest, once, packages } from "./lib/kept.mjs";
import { cacheRoot } from "./lib/references.mjs";
import { suite } from "../tests/scripts/ours.mjs";

const STACK = "ts5-dev";
const REPO = path.resolve(BENCH, "..");
const started = Date.now();

const [args, extras] = (all => {
	const cut = all.indexOf("--");
	return cut < 0 ? [all, []] : [all.slice(0, cut), all.slice(cut + 1)];
})(process.argv.slice(2));
const option = name => {
	const i = args.indexOf(`--${name}`);
	return i >= 0 ? args[i + 1] : undefined;
};
const variants = (option("variants") ?? "plain,flamework-v1").split(",").filter(Boolean);
const cores = (option("cores") ?? "1,4").split(",").filter(Boolean);
const keep = args.includes("--keep");

function fail(message) {
	console.error(`check: ${message}`);
	process.exit(2);
}

function findBloodmoon() {
	const given = option("bloodmoon") ?? process.env.BLOODMOON;
	if (given) {
		if (!fs.existsSync(given)) fail(`no Bloodmoon at ${given}`);
		return path.resolve(given);
	}
	for (const name of ["bloodmoon.exe", "bloodmoon"]) {
		const at = path.join(REPO, name);
		if (fs.existsSync(at) && fs.statSync(at).isFile()) return at;
	}
	return "bloodmoon";
}

const hash = () => crypto.createHash("sha256");

/** A hash of every file under `dir`, names and bytes, in a fixed order. */
function hashTree(dir, h = hash(), rel = "") {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
		const p = path.join(dir, entry.name);
		const r = `${rel}/${entry.name}`;
		if (entry.isDirectory()) hashTree(p, h, r);
		else h.update(r).update("\0").update(fs.readFileSync(p)).update("\0");
	}
	return h;
}

function run(file, argv, options = {}) {
	return spawnSync(file, argv, { encoding: "utf8", maxBuffer: 1 << 28, ...options });
}

// 1. The packages, once for each lockfile.
const { key: stackKey, modules } = packages(STACK, text => console.log(`check: ${text}`), fail);

const workRoot = path.join(cacheRoot, "work");
// What an interrupted check left, a day or more ago.
if (fs.existsSync(workRoot)) {
	for (const name of fs.readdirSync(workRoot)) {
		const at = path.join(workRoot, name);
		if (Date.now() - fs.statSync(at).mtimeMs > 86400000) fs.rmSync(at, { recursive: true, force: true });
	}
}
const project = (name, variant) => {
	const dir = path.join(workRoot, `${name}-${process.pid}-${variant}`);
	fs.rmSync(dir, { recursive: true, force: true });
	return assemble({ dir, stack: STACK, variant, modules });
};

/** Files a build leaves that are not its output. */
const IGNORED = [/\.tsbuildinfo$/, /(^|\/)flamework\.build$/];

/** `{ path: bytes }` of `out/` and `include/` under `dir`. */
function outputs(dir) {
	const files = {};
	for (const root of ["out", "include"]) {
		const walk = (at, rel) => {
			if (!fs.existsSync(at)) return;
			for (const entry of fs.readdirSync(at, { withFileTypes: true })) {
				const p = path.join(at, entry.name);
				const r = `${rel}/${entry.name}`;
				if (entry.isDirectory()) walk(p, r);
				else if (!IGNORED.some(re => re.test(r))) files[r] = fs.readFileSync(p);
			}
		};
		walk(path.join(dir, root), root);
	}
	return files;
}

/** What of the output is ours for every game: the files of `runtime/`, which began as stock's. */
const RUNTIME = path.join(REPO, "packages/compiler/runtime");
const library = Object.fromEntries(fs.readdirSync(RUNTIME).map(f => [`include/${f}`, fs.readFileSync(path.join(RUNTIME, f))]));

/** Stock's output for `variant`, made once for this game, this assembly and these packages, with our own library in it. */
function reference(variant) {
	const told = extras.length === 0 ? "" : JSON.stringify(extras);
	const key = hashTree(GAME, hash().update(variant).update(told).update(stackKey).update(version).update(fs.readFileSync(path.join(BENCH, "lib/assemble.mjs"))))
		.digest("hex")
		.slice(0, 16);
	const root = path.join(cacheRoot, "reference");
	const final = path.join(root, `${variant}-${key}`);
	if (!fs.existsSync(final)) {
		console.log(`check: making stock roblox-ts's output for ${variant} (once for this game)`);
		const dir = project("stock", variant);
		const cli = path.join(modules, "roblox-ts/out/CLI/cli.js");
		const built = run(process.execPath, [cli, "build", "-p", dir, ...extras], { cwd: dir });
		if (built.status !== 0) {
			console.error(built.stdout + built.stderr);
			fail(`stock roblox-ts failed on ${variant}: the game is broken, not Bloodmoon`);
		}
		once(final, tmp => {
			for (const [file, bytes] of Object.entries(outputs(dir))) {
				fs.mkdirSync(path.dirname(path.join(tmp, file)), { recursive: true });
				fs.writeFileSync(path.join(tmp, file), bytes);
			}
		});
		fs.rmSync(dir, { recursive: true, force: true });
		keepLatest(root, `${variant}-`);
	}
	return { ...outputs(final), ...library };
}

/** The first line where two texts differ, both sides. */
function firstDifference(got, want) {
	const a = got.toString("utf8").split("\n");
	const b = want.toString("utf8").split("\n");
	for (let i = 0; i < Math.max(a.length, b.length); i++) {
		if (a[i] !== b[i]) return `line ${i + 1}\n      stock:     ${(b[i] ?? "(end of file)").slice(0, 200)}\n      bloodmoon: ${(a[i] ?? "(end of file)").slice(0, 200)}`;
	}
	return "line endings or bytes past the last line, or it is stock's again: take it out of tests/fixtures/ours/benchmark.txt";
}

const bloodmoon = findBloodmoon();
let failed = false;
const own = suite("benchmark");
/** The name that `tests/fixtures/ours/benchmark.txt` has for a file of `variant`, `plain/server/main.ts`. */
const listed = (variant, file) => `${variant}/${file.replace(/^out\//, "").replace(/\.luau$/, ".ts")}`;
if (args.includes("--ours")) {
	const made = new Map();
	for (const variant of variants) {
		const dir = project("ours", variant);
		const built = run(bloodmoon, ["-p", dir], { cwd: dir });
		if (built.status !== 0) fail(`${bloodmoon} failed on ${variant}: ${built.error?.message ?? built.stdout + built.stderr}`);
		for (const [file, bytes] of Object.entries(outputs(dir))) made.set(listed(variant, file), bytes.toString("utf8"));
		fs.rmSync(dir, { recursive: true, force: true });
	}
	own.keep(p => made.get(p));
	own.wrong = suite("benchmark").wrong;
}
for (const line of extras.length === 0 ? own.wrong : []) {
	console.log(`FAIL ${line}`);
	failed = true;
}
for (const variant of variants) {
	const want = reference(variant);
	for (const n of cores) checkBuild(variant, n, want);
}

{
	const dir = path.join(workRoot, `generated-${process.pid}`);
	const generated = path.join(dir, "generated");
	generate({ size: "medium", out: generated });
	for (const variant of variants) {
		writeSource(path.join(dir, variant), variant, generated);
		const wrong = lost(path.join(dir, variant));
		failed ||= wrong.length > 0;
		console.log(`${wrong.length === 0 ? "ok  " : "FAIL"} ${variant}, the generated medium game: ${wrong.length} imports that lead to no file`);
		for (const line of wrong.slice(0, 10)) console.log(`    ${line}`);
	}
	fs.rmSync(dir, { recursive: true, force: true });
}

/** Builds `variant` with `n` cores and compares what it wrote with `want`. */
function checkBuild(variant, n, want) {
	const dir = project(`bloodmoon-${n}`, variant);
	const built = run(bloodmoon, ["--cores", n, "-p", dir, ...extras], { cwd: dir });
	if (built.error) fail(`cannot run ${bloodmoon}: ${built.error.message}`);
	const got = outputs(dir);
	const different = [];
	const missing = [];
	const extra = [];
	let ours = 0;
	for (const [file, bytes] of Object.entries(want)) {
		if (!(file in got)) missing.push(file);
		else if (extras.length === 0 && own.own(listed(variant, file), got[file].toString("utf8")) && !bytes.equals(got[file])) ours++;
		else if (!bytes.equals(got[file]) || (extras.length === 0 && own.all.has(listed(variant, file)))) different.push(file);
	}
	for (const file of Object.keys(got)) if (!(file in want)) extra.push(file);
	const ok = built.status === 0 && different.length === 0 && missing.length === 0 && extra.length === 0;
	failed ||= !ok;
	const identical = Object.keys(want).length - different.length - missing.length - ours;
	console.log(
		`${ok ? "ok  " : "FAIL"} ${variant}, --cores ${n}: exit ${built.status ?? built.signal}, ${identical} identical, ${ours} our own, ${different.length} different, ${missing.length} missing, ${extra.length} extra`,
	);
	if (built.status !== 0) {
		const text = (built.stdout + built.stderr).replaceAll(dir + path.sep, "").replaceAll(dir + "/", "");
		for (const line of text.trim().split("\n").slice(0, 15)) console.log(`    ${line}`);
	}
	for (const file of different.slice(0, 10)) console.log(`    different: ${file}, ${firstDifference(got[file], want[file])}`);
	for (const file of missing.slice(0, 10)) console.log(`    missing: ${file}`);
	for (const file of extra.slice(0, 10)) console.log(`    extra: ${file}`);
	if (keep) console.log(`    kept: ${dir}`);
	else fs.rmSync(dir, { recursive: true, force: true });
}
console.log(`check: ${failed ? "FAILED" : "passed"} in ${((Date.now() - started) / 1000).toFixed(1)} s (${bloodmoon})`);
process.exit(failed ? 1 : 0);
