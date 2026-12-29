// node tests/scripts/dealt.mjs EXE [--seed N|new] [--rounds N] [--jobs N] [--only TEXT] [--whole] [PROJECT...]
// Holds that what a file becomes, and what is said of a wrong program, does not hang on which files
// were checked before it by the same checker, nor on where its tree stands among those of the others.
// Each round deals the files of each program to two, three or four groups at random, puts their trees
// in an order of its own, and builds it with a core for each group; it must come out as with one core:
// the same files, or the same problems with the same words in the same order. The programs:
// - the fixtures of `tests/fixtures/` as one project, and the tests of roblox-ts as one, with the cases that
//   `conformance.mjs` cuts out of them if it has run here;
// - what does not compile of both, and the cases of `tests/fixtures/refused`: those TypeScript refuses, and
//   those roblox-ts does, apart and 20 to a project, as it says these only of a program without type
//   errors, and only of the first file that has some. It is every tenth of each, or all with `--whole`,
//   and always all of `mixed_*`, which are about this;
// - each folder of `dealt/`: a few files each, one of which can change what another becomes. With a `prints.txt`,
//   `main.ts` is run in Lune as well, and has to print that: what TypeScript says that the program prints;
// - each PROJECT.
// The number of a round is all there is to it: `--seed N --rounds 1` deals as round N did.
// `--seed new` begins somewhere else every time. `--only` takes the programs with TEXT in their name.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile, spawnSync } from "node:child_process";
import { interpreted } from "./ours.mjs";
import { refusedCases } from "./refused.mjs";
import { lune } from "./run/lune.mjs";

const args = process.argv.slice(2);
const option = (name, otherwise) => {
	const at = args.indexOf(name);
	return at < 0 ? otherwise : args.splice(at, 2)[1];
};
const asked = option("--seed", "1");
const seed = asked === "new" ? crypto.randomInt(1, 1e9) : Number(asked);
const rounds = Number(option("--rounds", "6"));
const jobs = Number(option("--jobs", "2"));
const only = option("--only", "");
const whole = args.includes("--whole") && args.splice(args.indexOf("--whole"), 1).length > 0;
const [given, ...projects] = args;
if (!given || !(seed > 0) || !(rounds > 0)) throw new Error("name the compiler; a seed and rounds are numbers from 1");
const exe = path.resolve(given);
const golden = path.join(import.meta.dirname, "../fixtures");
const oracle = path.join(golden, "../reference/roblox-ts");
const suite = path.join(oracle, "roblox-ts/tests");
const temp = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-dealt-")));
process.on("exit", () => fs.rmSync(temp, { recursive: true, force: true }));
const started = Date.now();
const seconds = () => ((Date.now() - started) / 1000).toFixed(0);

/** The files under `dir` that are not of a package. */
const walk = dir => !fs.existsSync(dir) ? [] : fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
	if (e.name === "node_modules") return [];
	return e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)];
}).sort();
const link = (from, to) => {
	fs.mkdirSync(path.dirname(to), { recursive: true });
	fs.symlinkSync(fs.realpathSync(from), to, "junction");
};

/** Builds the project in `dir` from nothing. */
const build = (dir, words) => new Promise(resolve => {
	for (const d of ["out", "node_modules/.cache/bloodmoon"]) fs.rmSync(path.join(dir, d), { recursive: true, force: true });
	execFile(exe, words, { cwd: dir, encoding: "utf8", maxBuffer: 1 << 28, timeout: 120_000 }, (why, out, err) => {
		const said = `${why ? why.code ?? why.signal : 0}\n${out}${err}`.replaceAll("\\", "/").replaceAll(dir.replaceAll("\\", "/"), "DIR");
		const made = new Map(why ? [] : walk(path.join(dir, "out")).map(f => [path.relative(dir, f), fs.readFileSync(f, "utf8")]));
		resolve({ said, made });
	});
});

/** Where the first line is that two texts do not share, and both sides of it. */
function apart(one, other) {
	const [a, b] = [one.split("\n"), other.split("\n")];
	const i = a.findIndex((line, n) => line !== b[n]);
	const at = i < 0 ? a.length : i;
	// The first line is the exit code. What was said tells more, such as where it crashed.
	if (at === 0) return `exit ${a[0]} on one core, ${b[0]} dealt\n${b.slice(1, 12).join("\n").slice(0, 1200)}`;
	return `line ${at + 1}\n    one core: ${(a[at] ?? "(the end)").slice(0, 300)}\n    dealt:    ${(b[at] ?? "(the end)").slice(0, 300)}`;
}

/** An empty project with `words` for the command line. Its files go under `src`. */
function project(name, words, settle) {
	const dir = path.join(temp, name.replace(/\W+/g, "-"));
	fs.mkdirSync(path.join(dir, "src"), { recursive: true });
	settle(dir);
	return { name, dir, words };
}
const like_oracle = dir => {
	for (const p of ["types", "compiler-types"]) link(path.join(oracle, "node_modules/@rbxts", p), path.join(dir, "node_modules/@rbxts", p));
	for (const f of ["tsconfig.json", "default.project.json", "package.json"]) fs.copyFileSync(path.join(oracle, f), path.join(dir, f));
};
const like_suite = dir => {
	for (const e of fs.readdirSync(suite, { withFileTypes: true })) {
		if (["src", "out", "include", "node_modules"].includes(e.name)) continue;
		fs.cpSync(path.join(suite, e.name), path.join(dir, e.name), { recursive: true });
	}
	const packages = path.join(suite, "node_modules/@rbxts");
	for (const p of fs.readdirSync(packages)) link(path.join(packages, p), path.join(dir, "node_modules/@rbxts", p));
};

/** Moves the file `f` of a project out of it. */
function set_aside(p, f) {
	fs.mkdirSync(path.dirname(path.join(p.dir, "aside", f)), { recursive: true });
	fs.renameSync(path.join(p.dir, f), path.join(p.dir, "aside", f));
}

/** Moves the files with errors that `code` matches out of a project, until there are none, and answers with their names. */
async function sift(p, code = "") {
	const out = [];
	for (;;) {
		const { said } = await build(p.dir, [...p.words, "--cores", "1"]);
		if (said.startsWith("0\n")) return out;
		const refusals = new RegExp(`^(?:DIR/)?(src/.*?\\.tsx?):\\d+:\\d+(?:: | - )error${code}`, "gm");
		const wrong = [...new Set([...said.matchAll(refusals)].map(m => m[1]))].filter(f => fs.existsSync(path.join(p.dir, f)));
		if (wrong.length === 0 && code) return out;
		if (wrong.length === 0) throw new Error(`${p.name} does not compile, and not for one of its files:\n${said.slice(0, 2000)}`);
		for (const f of wrong) set_aside(p, f);
		out.push(...wrong);
	}
}

/** A right project, and one with the files taken out of it as well, when there are any. */
async function both(p, settle) {
	await sift(p);
	if (!fs.existsSync(path.join(p.dir, "aside"))) return [p];
	const all = project(`${p.name}, with what is refused`, p.words, settle);
	fs.cpSync(path.join(p.dir, "src"), path.join(all.dir, "src"), { recursive: true });
	fs.cpSync(path.join(p.dir, "aside/src"), path.join(all.dir, "src"), { recursive: true });
	fs.rmSync(path.join(p.dir, "aside"), { recursive: true });
	return [p, all];
}

const SUITE_WORDS = ["--allowCommentDirectives", "--optimizedLoops"];
/** What each name makes: some programs. */
const makers = {
	"the fixtures": () => {
		const p = project("the fixtures", [], like_oracle);
		for (const f of fs.readdirSync(golden).filter(f => /(?<!\.d)\.tsx?$/.test(f))) fs.copyFileSync(path.join(golden, f), path.join(p.dir, "src", f));
		return both(p, like_oracle);
	},
	"roblox-ts's tests": () => {
		const p = project("roblox-ts's tests", SUITE_WORDS, like_suite);
		fs.cpSync(path.join(suite, "src"), path.join(p.dir, "src"), { recursive: true });
		// What roblox-ts refuses goes out by name: it stops at the first such file, so a build finds only one.
		const refused = new Set();
		for (const f of fs.readdirSync(path.join(golden, "conformance/cases"))) {
			for (const m of fs.readFileSync(path.join(golden, "conformance/cases", f), "utf8").matchAll(/^-- REFUSED (\d+)/gm)) refused.add(`src/tests/cases/${path.parse(f).name}/${m[1]}`);
		}
		for (const at of walk(path.join(p.dir, "src"))) {
			const f = path.relative(p.dir, at).replaceAll("\\", "/");
			if (f.startsWith("src/diagnostics/") || refused.has(f.replace(/\.tsx?$/, ""))) set_aside(p, f);
		}
		return both(p, like_suite);
	},
	...Object.fromEntries(fs.readdirSync(path.join(golden, "dealt")).map(name => [`dealt/${name}`, () => {
		const p = project(`dealt/${name}`, [], like_oracle);
		fs.cpSync(path.join(golden, "dealt", name), path.join(p.dir, "src"), { recursive: true });
		return [p];
	}])),
	"the refused cases": async () => {
		const [typed, lowered] = [[], []];
		for (const { file, line, text, isLowered } of refusedCases()) {
			(isLowered ? lowered : typed).push([`${path.parse(file).name}_${line}${path.extname(file)}`, text]);
		}
		const some = list => list.filter((_, i) => whole || i % 10 === 0);
		const of_these = (name, files) => {
			const p = project(name, [], like_oracle);
			for (const [f, text] of files) fs.writeFileSync(path.join(p.dir, "src", f), text);
			return p;
		};
		const parts = [];
		for (let i = 0; i < lowered.length; i += 20) parts.push(lowered.slice(i, i + 20));
		const out = some(parts).map((files, i) => of_these(`the refused cases, of roblox-ts, ${i + 1}`, files));
		// What one file declares for all makes a type error of another here and there.
		for (const p of out) await sift(p, " TS\\d");
		return [of_these("the refused cases, of TypeScript", typed.filter(([f], i) => whole || i % 10 === 0 || f.startsWith("mixed_"))), ...out];
	},
	...Object.fromEntries(projects.map(from => [from, () => {
		const p = project(path.basename(path.resolve(from)), [], () => {});
		for (const e of fs.readdirSync(from)) {
			if (["out", "include", ".git"].includes(e)) continue;
			if (e !== "node_modules") fs.cpSync(path.join(from, e), path.join(p.dir, e), { recursive: true });
			else for (const q of fs.readdirSync(path.join(from, e))) if (!q.startsWith(".")) link(path.join(from, e, q), path.join(p.dir, e, q));
		}
		return [p];
	}])),
};

console.log(`seeds ${seed} to ${seed + rounds - 1}`);
let different = 0;
/** Holds the rounds against one core. */
async function hold(p) {
	const one = await build(p.dir, [...p.words, "--cores", "1"]);
	const is_right = one.said.startsWith("0\n");
	const problems = (one.said.match(/\berror\b/g) ?? []).length;
	// A crash is no answer to hold others against.
	if (!is_right && problems === 0) {
		different++;
		console.log(`${p.name}: fails on one core\n${one.said.slice(0, 1000)}`);
		return;
	}
	let bad = 0;
	const prints = path.join(p.dir, "src/prints.txt");
	if (fs.existsSync(prints)) {
		const { stdout, stderr, error } = spawnSync(lune(), ["run", path.join(import.meta.dirname, "run/several.luau"), path.join(p.dir, "out")], { encoding: "utf8", timeout: 60_000, env: interpreted });
		const printed = `${stdout ?? ""}${stderr ?? ""}${error ?? ""}`.replaceAll("\r", "");
		if (printed !== fs.readFileSync(prints, "utf8").replaceAll("\r", "")) {
			different++;
			console.log(`${p.name}: does not print what tests/fixtures/${p.name}/prints.txt says, but\n${printed.slice(0, 1200)}`);
		}
	}
	for (let n = seed; n < seed + rounds; n++) {
		const cores = 2 + (n % 3);
		const it = await build(p.dir, [...p.words, "--cores", `${cores}`, "--deal", `${n}`]);
		const names = [...new Set([...one.made.keys(), ...it.made.keys()])].filter(f => one.made.get(f) !== it.made.get(f));
		if (it.said === one.said && names.length === 0) continue;
		bad++;
		const why = it.said !== one.said ? `what is said, ${apart(one.said, it.said)}` : `${names.length} files, ${names.slice(0, 5).join(", ")}: ${apart(one.made.get(names[0]) ?? "", it.made.get(names[0]) ?? "")}`;
		console.log(`${p.name}: other on ${cores} cores with --seed ${n} --rounds 1: ${why}`);
	}
	different += bad;
	console.log(`${p.name}: ${walk(path.join(p.dir, "src")).length} files, ${is_right ? `${one.made.size} written` : `${problems} problems`}; ${bad} of ${rounds} rounds differ, after ${seconds()} s`);
}

const work = [];
const run = async list => {
	const next = list[Symbol.iterator]();
	await Promise.all(Array.from({ length: jobs }, async () => { for (const one of next) await one(); }));
};
// The name of a program begins with that of what makes it.
const made = Object.entries(makers).filter(([name]) => name.includes(only) || only.startsWith(name)).map(([, make]) => make);
await run(made.map(make => async () => { work.push(...await make()); }));
await run(work.filter(p => p.name.includes(only)).map(p => () => hold(p)));
console.log(`${different} differences in ${seconds()} s, from seed ${seed}`);
process.exitCode = different > 0 ? 1 : 0;
