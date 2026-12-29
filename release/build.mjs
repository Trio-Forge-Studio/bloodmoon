// node release/build.mjs OUT [--profile-required | --plain] [--lto off|thin|full] [--keep DIR]
//
// Builds the Bloodmoon that is shipped: a release build that was first run, with counters in it,
// over programs of this repository, and is then built again with what those runs counted.
//
//   OUT                 the program to write
//   --profile-required  stop when this cannot be done here, instead of making a plain release build
//   --plain             a plain release build, without all this
//   --lto MODE          link-time optimization of both builds (off)
//   --keep DIR          keep the program with counters, the counts and what it wrote in DIR
//
// It needs `blood`, Clang (`BLOOD_CC`, or `clang` on the PATH), `llvm-profdata` of the same LLVM,
// `npm ci --prefix tests/reference/roblox-ts` and `node tests/reference/typescript/setup.mjs`. When one of them is missing, it says so and makes a plain release
// build: that program is right too, only slower. When what a program writes is not what
// roblox-ts writes, it always stops, and leaves no OUT: then the program or its build is wrong.
//
// The runs are over the fixtures of `tests/fixtures/`, the refused programs of `tests/fixtures/refused/`, and the
// small benchmark game, plain and with Flamework. The larger games and the public projects are left
// out, so that they can tell whether the gain holds for programs that nothing was fitted to.
//
// Both builds get the environment as it is, `BLOOD_CPU` and `LINK` too. What is counted runs on one
// core, as counters that several threads share do not count the same twice.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const USAGE = "usage: node release/build.mjs OUT [--profile-required | --plain] [--lto off|thin|full] [--keep DIR]";
const root = path.resolve(import.meta.dirname, "..");
const exe = name => (process.platform === "win32" ? `${name}.exe` : name);

/** Something that this needs is not here, or does not work: a plain build can still be made. */
class Unable extends Error {}

const how = { out: undefined, required: false, plain: false, lto: "off", keep: undefined };
const args = process.argv.slice(2);
while (args.length > 0) {
	const arg = args.shift();
	if (arg === "--profile-required") how.required = true;
	else if (arg === "--plain") how.plain = true;
	else if (arg === "--lto" && ["off", "thin", "full"].includes(args[0])) how.lto = args.shift();
	else if (arg === "--keep" && args.length > 0) how.keep = path.resolve(args.shift());
	else if (!arg.startsWith("-") && how.out === undefined) how.out = path.resolve(arg);
	else stop(USAGE, 2);
}
if (how.out === undefined || (how.required && how.plain)) stop(USAGE, 2);

function stop(why, status = 1) {
	console.error(`release: ${why}`);
	process.exit(status);
}

const say = text => console.log(`release: ${text}`);
let since = Date.now();
/** Says that a step is over, and how long it took. */
function over(text) {
	say(`${text}, ${Math.round((Date.now() - since) / 1000)} s`);
	since = Date.now();
}

/** Runs a command and keeps what it says. */
const ask = (command, words, options = {}) => spawnSync(command, words, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28, ...options });

/** A release build of this checkout, with `more` words for `blood build`. */
function build(to, more) {
	const done = spawnSync("blood", ["build", "bloodmoon.main", "--release", "--lto", how.lto, ...more, "-o", to], { cwd: root, stdio: "inherit" });
	if (done.error) throw new Unable(`blood cannot be run (${done.error.message})`);
	if (done.status !== 0) throw new Unable(`blood build ${more.join(" ")} failed`);
}

/** The `llvm-profdata` that came with the Clang that Blood uses: another LLVM may not read its counts. */
function profdata() {
	const release = text => text?.match(/version (\d+\.\d+\.\d+)/)?.[1];
	const clang = process.env.BLOOD_CC || "clang";
	const own = release(ask(clang, ["--version"]).stdout);
	if (own === undefined) throw new Unable(`there is no Clang at ${clang}`);
	const found = fs.existsSync(clang) ? clang : ask(process.platform === "win32" ? "where" : "which", [clang]).stdout.split(/\r?\n/)[0];
	const dirs = [path.dirname(fs.realpathSync(found)), process.env.BLOOD_LLVM_BIN].filter(Boolean);
	for (const dir of dirs) {
		const tool = path.join(dir, exe("llvm-profdata"));
		if (fs.existsSync(tool) && release(ask(tool, ["--version"]).stdout) === own) return tool;
	}
	throw new Unable(`there is no llvm-profdata of LLVM ${own} in ${dirs.join(" or ")}`);
}

/**
 * Holds what `program` makes of the small benchmark game to what roblox-ts makes of it. With
 * `keep`, answers the folders of the projects, which then are the caller's to remove.
 */
function check(program, env, keep) {
	const done = ask("node", [path.join(root, "benchmark/check.mjs"), "--bloodmoon", program, ...(keep ? ["--keep"] : [])], { env });
	process.stdout.write(done.stdout);
	process.stderr.write(done.stderr);
	const projects = [...done.stdout.matchAll(/^\s+kept: (.+)$/gm)].map(m => m[1].trim());
	if (done.status === 0) return projects;
	for (const dir of projects) fs.rmSync(dir, { recursive: true, force: true });
	// 2 is for what it needs itself: a package, or roblox-ts.
	if (done.status === 2) throw new Unable("benchmark/check.mjs cannot run here");
	throw new Error(`${program} does not make of the small benchmark game what roblox-ts makes of it`);
}

/**
 * How much more the counts of the games weigh than those of the fixtures. Each fixture is a run of its own that
 * reads the whole library again: they make 96 of 100 counts of all runs, and little of that is checking. With this
 * weight the games make about two thirds, and what is hot in a real build counts as hot. The fixtures stay in, as they
 * alone have the rare features and the errors.
 */
const GAMES = 40;

/** How long the program with counters may take for one file of refused programs, in milliseconds. Each takes a second at most. */
const LATE = 60_000;

/**
 * Runs `program`, which counts, over what it is to learn from. What the games count goes to `games`, and `aside`
 * is for counts nobody needs.
 */
function train(program, aside, into, games) {
	fs.mkdirSync(into, { recursive: true });
	const compile = (words, ends, options) => {
		const done = ask(program, words, options);
		const isLate = options?.timeout !== undefined && done.error?.code === "ETIMEDOUT";
		if ((done.error && !isLate) || (ends && !ends.includes(done.status))) throw new Error(`the program with counters ended with ${done.status ?? done.signal ?? done.error} on ${words.join(" ")}: ${done.stderr?.slice(0, 500)}`);
		return done;
	};
	const sources = dir => fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith(".ts") && !f.endsWith(".d.ts")).sort().map(f => `${dir}/${f}`);
	// Some fixtures are only compiled in part as yet, and `blood test` says which.
	const lone = (f, ends, options) => compile(["--project", "tests/reference/roblox-ts", f, "-o", path.join(into, "out.luau")], ends, options);
	for (const f of sources("tests/fixtures")) lone(f, [0, 1]);
	// These hold many small programs, which `blood test` compiles one by one. Here they are one
	// program with every name declared many times. A crash on it, 101 or a signal, or no end within LATE, is worth a line, but it
	// is `blood test` that says whether the compiler is right. More than two are no longer the odd program
	// that nobody writes: then this one was built wrongly.
	const crashed = [];
	for (const f of sources("tests/fixtures/refused")) {
		const done = lone(f, undefined, { timeout: LATE });
		if ([0, 1].includes(done.status)) continue;
		crashed.push(f);
		console.error(`release: NOTHING LEARNED from ${f}, taken as one program, as it ${done.error ? `had not ended after ${LATE / 1000} s` : `ended with ${done.status ?? done.signal}`}: ${done.stderr.split("\n")[0]}`);
	}
	if (crashed.length > 0) console.error(`release: ${crashed.length} of the refused files passed over, two at most`);
	if (crashed.length > 2) throw new Error(`the program with counters crashed on ${crashed.join(", ")}`);
	const projects = check(program, { ...process.env, LLVM_PROFILE_FILE: path.join(aside, "%p.profraw") }, true);
	const env = { ...process.env, LLVM_PROFILE_FILE: path.join(games, "%p.profraw") };
	try {
		for (const dir of projects) {
			for (const x of ["out", "include", "node_modules/.cache"]) fs.rmSync(path.join(dir, x), { recursive: true, force: true });
			compile(["--cores", "1", "-p", dir], [0], { cwd: dir, env });
			// And once more after an edit, which goes another way through the compiler.
			const edited = fs.readdirSync(path.join(dir, "src"), { recursive: true }).filter(f => f.endsWith(".ts") && !f.endsWith(".d.ts")).sort().at(-1);
			fs.appendFileSync(path.join(dir, "src", edited), "\nexport const trainingEdit = 1;\n");
			compile(["--cores", "1", "-p", dir], [0], { cwd: dir, env });
		}
	} finally {
		for (const dir of projects) fs.rmSync(dir, { recursive: true, force: true });
	}
}

/** Builds OUT with what a first build counted, all in the folder `work`. */
function buildWithProfile(work) {
	const merge = profdata();
	if (!fs.existsSync(path.join(root, "tests/reference/roblox-ts/node_modules/@rbxts/compiler-types"))) throw new Unable("the packages of tests/reference/roblox-ts/ are not installed (npm ci --prefix tests/reference/roblox-ts)");
	if (!fs.existsSync(path.join(root, "tests/reference/typescript/node_modules/typescript-6"))) throw new Unable("the packages of tests/reference/typescript/ are not installed (node tests/reference/typescript/setup.mjs)");
	const counts = path.join(work, "counts");
	const games = path.join(work, "games");
	const counting = path.join(work, exe("counting"));
	build(counting, ["--pgo", `generate=${counts}`]);
	over("built the program with counters");
	// The counts of an earlier run would be added to these.
	fs.rmSync(counts, { recursive: true, force: true });
	fs.mkdirSync(counts, { recursive: true });
	fs.rmSync(games, { recursive: true, force: true });
	fs.mkdirSync(games, { recursive: true });
	train(counting, path.join(work, "aside"), path.join(work, "written"), games);
	const counted = (dir, weight) => fs.readdirSync(dir).filter(f => f.endsWith(".profraw")).map(f => `${weight},${path.join(dir, f)}`);
	const files = counted(counts, 1);
	const more = counted(games, GAMES);
	// Blood builds without counters, and says nothing, when it does not know its compiler as Clang.
	if (files.length === 0 || more.length === 0) throw new Unable("the program with counters counted nothing");
	const profile = path.join(work, "counts.profdata");
	// In a file, as a command on Windows cannot be long enough for them all.
	const list = path.join(work, "counts.txt");
	fs.writeFileSync(list, [...files, ...more].join("\n"));
	const merged = ask(merge, ["merge", "-o", profile, "-f", list]);
	const functions = Number(ask(merge, ["show", profile]).stdout?.match(/Total functions: (\d+)/)?.[1] ?? 0);
	if (merged.status !== 0 || functions === 0) throw new Unable(`llvm-profdata made nothing of the counts: ${merged.stderr}`);
	over(`counted ${functions} functions`);
	build(how.out, ["--pgo", `use=${profile}`]);
	over("built the program from the counts");
	// This is the one that is shipped, and it is optimized in its own way.
	check(how.out, process.env, false);
	over("checked it");
}

fs.rmSync(how.out, { force: true });
let why;
if (!how.plain) {
	const work = how.keep ?? fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-release-"));
	try {
		buildWithProfile(work);
	} catch (e) {
		fs.rmSync(how.out, { force: true });
		if (!(e instanceof Unable)) throw e;
		why = e.message;
	} finally {
		if (how.keep === undefined) fs.rmSync(work, { recursive: true, force: true });
	}
	if (why === undefined) {
		say(`${how.out} is a release build with profile data`);
		process.exit(0);
	}
	if (how.required) stop(`no build with profile data: ${why}`);
	say(`no build with profile data, so a plain release build: ${why}`);
}
try {
	build(how.out, []);
} catch (e) {
	stop(e.message);
}
say(`${how.out} is a plain release build`);
